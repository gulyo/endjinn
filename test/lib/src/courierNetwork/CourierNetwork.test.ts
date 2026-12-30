import { KeyCourierNetwork } from "@endjinn/courier-network";
import { type CommandDto, type Courier, ProviderName } from "@endjinn/interface";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
	createModuleCommand,
	createTestEnvelope,
	createTestEngine,
	createTestMessage,
	silenceLogger,
} from "../support";

const URL = "http://localhost/endpoint";
const fetchMock = vi.fn<typeof fetch>();

const encode = (text: string) => new TextEncoder().encode(text);

const streamOf = (...chunks: string[]) =>
	new ReadableStream<Uint8Array>({
		start(controller) {
			chunks.forEach((chunk) => {
				controller.enqueue(encode(chunk));
			});
			controller.close();
		},
	});

const authorization = () => {
	const headers = new Headers();
	headers.set("Authorization", "Bearer t");
	return Object.fromEntries(headers);
};

const provide = (key: KeyCourierNetwork, headers?: Record<string, string>) => {
	const engine = createTestEngine();
	const courier: Courier = engine.sysArgs.providers[ProviderName.COURIER].provide({
		key,
		dto: { url: URL, headers } as never,
	});
	const received: CommandDto[][] = [];
	courier.commands?.subscribe((commands) => received.push(commands));
	return { courier, received };
};

beforeEach(() => {
	vi.stubGlobal("fetch", fetchMock);
	silenceLogger();
});

afterEach(() => {
	fetchMock.mockReset();
});

describe("CourierHttp", () => {
	it("POSTs the Message as JSON, with the configured headers", async () => {
		fetchMock.mockResolvedValue(new Response(null, { status: 204 }));
		const { courier } = provide(KeyCourierNetwork.HTTP, authorization());
		const message = createTestMessage();
		await courier.transmit(message);
		const [url, init] = fetchMock.mock.calls[0];
		expect(url).toBe(URL);
		expect(init?.method).toBe("POST");
		expect(init?.body).toBe(JSON.stringify(message));
		const headers = new Headers(init?.headers);
		expect(headers.get("Content-Type")).toBe("application/json");
		expect(headers.get("Authorization")).toBe("Bearer t");
	});

	it("publishes the Commands of the response envelope", async () => {
		const commands = [createModuleCommand(["a"])];
		fetchMock.mockResolvedValue(new Response(JSON.stringify(createTestEnvelope(commands))));
		const { courier, received } = provide(KeyCourierNetwork.HTTP);
		await courier.transmit(createTestMessage());
		expect(received).toEqual([commands]);
	});

	it("publishes nothing for an envelope without Commands", async () => {
		fetchMock.mockResolvedValue(new Response(JSON.stringify(createTestEnvelope())));
		const { courier, received } = provide(KeyCourierNetwork.HTTP);
		await courier.transmit(createTestMessage());
		expect(received).toEqual([]);
	});

	it("drops the Message on an error status without throwing", async () => {
		fetchMock.mockResolvedValue(new Response("boom", { status: 500 }));
		const { courier, received } = provide(KeyCourierNetwork.HTTP);
		await expect(courier.transmit(createTestMessage())).resolves.toBeUndefined();
		expect(received).toEqual([]);
	});

	it("logs a network error instead of throwing", async () => {
		fetchMock.mockRejectedValue(new TypeError("offline"));
		const { courier } = provide(KeyCourierNetwork.HTTP);
		await expect(courier.transmit(createTestMessage())).resolves.toBeUndefined();
	});

	it("aborts the requests in flight on dispose", async () => {
		fetchMock.mockResolvedValue(new Response(null, { status: 204 }));
		const { courier } = provide(KeyCourierNetwork.HTTP);
		await courier.transmit(createTestMessage());
		const signal = fetchMock.mock.calls[0][1]?.signal;
		courier[Symbol.dispose]();
		expect(signal?.aborted).toBe(true);
		expect(courier.commands).toBeUndefined();
	});
});

describe.each([
	[KeyCourierNetwork.SSE, "text/event-stream", (json: string) => `data: ${json}\n\n`],
	[KeyCourierNetwork.STREAM, "application/x-ndjson", (json: string) => `${json}\n`],
])("streaming Courier %s", (key, accept, frame) => {
	const envelopeJson = (path: string) => JSON.stringify(createTestEnvelope([createModuleCommand([path])]));

	it("asks for its media type", async () => {
		fetchMock.mockResolvedValue(new Response(streamOf()));
		const { courier } = provide(key);
		await courier.transmit(createTestMessage());
		expect(new Headers(fetchMock.mock.calls[0][1]?.headers).get("Accept")).toBe(accept);
	});

	it("publishes the Commands of every envelope of the stream, in order", async () => {
		fetchMock.mockResolvedValue(new Response(streamOf(frame(envelopeJson("a")), frame(envelopeJson("b")))));
		const { courier, received } = provide(key);
		await courier.transmit(createTestMessage());
		await vi.waitFor(() => {
			expect(received).toHaveLength(2);
		});
		expect(received.map(([command]) => (command as { dto: { path: string[] } }).dto.path)).toEqual([["a"], ["b"]]);
	});

	it("reassembles an envelope split between chunks", async () => {
		const text = frame(envelopeJson("a"));
		const middle = Math.floor(text.length / 2);
		fetchMock.mockResolvedValue(new Response(streamOf(text.slice(0, middle), text.slice(middle))));
		const { courier, received } = provide(key);
		await courier.transmit(createTestMessage());
		await vi.waitFor(() => {
			expect(received).toHaveLength(1);
		});
	});

	it("drops the Message on an error status without throwing", async () => {
		fetchMock.mockResolvedValue(new Response("boom", { status: 503 }));
		const { courier, received } = provide(key);
		await expect(courier.transmit(createTestMessage())).resolves.toBeUndefined();
		expect(received).toEqual([]);
	});

	it("skips unusable payloads and goes on", async () => {
		fetchMock.mockResolvedValue(new Response(streamOf(frame("not json"), frame(envelopeJson("a")))));
		const { courier, received } = provide(key);
		await courier.transmit(createTestMessage());
		await vi.waitFor(() => {
			expect(received).toHaveLength(1);
		});
	});

	it("logs a network error instead of throwing", async () => {
		fetchMock.mockRejectedValue(new TypeError("offline"));
		const { courier } = provide(key);
		await expect(courier.transmit(createTestMessage())).resolves.toBeUndefined();
	});
});
