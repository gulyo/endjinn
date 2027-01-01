import type { MessageEnvelope } from "@endjinn/courier-network";
import { type CommandRequestStructureDto, CommandType, MessageType } from "@endjinn/interface";
import { commandHeader } from "@endjinn/util";
import { afterEach, describe, expect, it } from "vitest";
import {
	CONTENT_TYPE_JSON,
	createMessage,
	HTTP_HEADER_CONTENT_TYPE,
	HTTP_STATUS_BAD_REQUEST,
	postMessage,
	readLine,
	startProxy,
	TEST_STRUCTURE,
} from "../support";

const requestStructure = (): CommandRequestStructureDto => ({
	...commandHeader(),
	type: CommandType.REQUEST_STRUCTURE,
});

describe("mcpProxy Engine endpoint", () => {
	let running: Awaited<ReturnType<typeof startProxy>> | undefined;

	afterEach(async () => {
		await running?.close();
		running = undefined;
	});

	it("rejects a body that is not a Message", async () => {
		running = await startProxy();
		const response = await fetch(`${running.baseUrl}/engine`, {
			body: JSON.stringify({ hello: "world" }),
			headers: { [HTTP_HEADER_CONTENT_TYPE]: CONTENT_TYPE_JSON },
			method: "POST",
		});
		expect(response.status).toBe(HTTP_STATUS_BAD_REQUEST);
	});

	it("opens a session per Engine and queues its Messages", async () => {
		running = await startProxy();
		await postMessage(running.baseUrl, createMessage("e1"));
		await postMessage(running.baseUrl, createMessage("e2"));
		expect(running.proxy.registry.list().map(({ engineId }) => engineId)).toEqual(["e1", "e2"]);
		expect(running.proxy.registry.get("e1").messages.size).toBe(1);
	});

	it("answers a plain HTTP Courier with the Commands queued for its Engine", async () => {
		running = await startProxy();
		const first = (await (await postMessage(running.baseUrl, createMessage("e1"))).json()) as MessageEnvelope;
		expect(first.commands).toEqual([]);
		const delivery = running.proxy.registry.get("e1").outbox.send([requestStructure()]);
		expect(delivery).toBe("queued");
		const second = (await (await postMessage(running.baseUrl, createMessage("e1"))).json()) as MessageEnvelope;
		expect(second.commands.map(({ type }) => type)).toEqual([CommandType.REQUEST_STRUCTURE]);
	});

	it("pushes Commands into the open stream of a streaming Courier", async () => {
		running = await startProxy();
		const response = await postMessage(running.baseUrl, createMessage("e1"), true);
		const reader = (response.body as ReadableStream<Uint8Array>).getReader();
		const delivery = running.proxy.registry.get("e1").outbox.send([requestStructure()]);
		expect(delivery).toBe("streamed");
		const envelope = (await readLine(reader)) as MessageEnvelope;
		expect(envelope.commands.map(({ type }) => type)).toEqual([CommandType.REQUEST_STRUCTURE]);
		await reader.cancel();
	});

	it("ends the previous stream when the Engine sends its next Message", async () => {
		running = await startProxy();
		const first = await postMessage(running.baseUrl, createMessage("e1"), true);
		const reader = (first.body as ReadableStream<Uint8Array>).getReader();
		const second = await postMessage(running.baseUrl, createMessage("e1"), true);
		expect(await readLine(reader)).toBeUndefined();
		await second.body?.cancel();
	});

	it("keeps the structure instead of queueing SYSTEM_STRUCTURE", async () => {
		running = await startProxy();
		await postMessage(
			running.baseUrl,
			createMessage("e1", { type: MessageType.SYSTEM_STRUCTURE, structure: TEST_STRUCTURE } as never),
		);
		const session = running.proxy.registry.get("e1");
		expect(session.structure.value).toEqual(TEST_STRUCTURE);
		expect(session.messages.size).toBe(0);
	});

	it("ends the session on SYSTEM_SHUTDOWN", async () => {
		running = await startProxy();
		await postMessage(running.baseUrl, createMessage("e1"));
		await postMessage(running.baseUrl, createMessage("e1", { type: MessageType.SYSTEM_SHUTDOWN }));
		expect(running.proxy.registry.list()).toEqual([]);
	});
});
