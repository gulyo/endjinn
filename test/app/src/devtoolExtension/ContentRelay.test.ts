import { ContentRelay } from "@app/devtool-extension/content";
import { RelayPortName } from "@app/devtool-extension/enumerable";
import { BridgeSource } from "@endjinn/devtools";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { FakePort } from "../support";

const postMessage = vi.fn();
const listeners: ((event: Partial<MessageEvent>) => void)[] = [];

const fromPage = (data: unknown, source: unknown = globalThis) => {
	listeners.forEach((listener) => {
		listener({ data, source: source as MessageEvent["source"] });
	});
};

const setUp = () => {
	const ports: FakePort[] = [];
	const relay = new ContentRelay(() => {
		const port = new FakePort(RelayPortName.CONTENT);
		ports.push(port);
		return port;
	});
	relay.start();
	return { ports, relay };
};

beforeEach(() => {
	postMessage.mockReset();
	listeners.length = 0;
	vi.stubGlobal("postMessage", postMessage);
	vi.stubGlobal("addEventListener", (_type: string, listener: (typeof listeners)[number]) => {
		listeners.push(listener);
	});
	vi.stubGlobal("removeEventListener", (_type: string, listener: (typeof listeners)[number]) => {
		listeners.splice(listeners.indexOf(listener), 1);
	});
});

describe("ContentRelay", () => {
	it("opens the port lazily and forwards page messages of the same window only", () => {
		const { ports } = setUp();
		fromPage({ source: "other-library" });
		fromPage({ source: BridgeSource.PAGE }, {});
		expect(ports).toHaveLength(0);
		fromPage({ source: BridgeSource.PAGE, n: 1 });
		fromPage({ source: BridgeSource.PAGE, n: 2 });
		expect(ports).toHaveLength(1);
		expect(ports[0]?.posted).toEqual([
			{ source: BridgeSource.PAGE, n: 1 },
			{ source: BridgeSource.PAGE, n: 2 },
		]);
	});

	it("reopens the port after a disconnect", () => {
		const { ports } = setUp();
		fromPage({ source: BridgeSource.PAGE });
		ports[0]?.emitDisconnect();
		fromPage({ source: BridgeSource.PAGE });
		expect(ports).toHaveLength(2);
		expect(ports[1]?.posted).toHaveLength(1);
	});

	it("posts panel requests to the page and ignores other messages", () => {
		const { relay } = setUp();
		relay.receive({ source: BridgeSource.PANEL, commands: [] });
		relay.receive({ source: BridgeSource.PAGE });
		relay.receive("noise");
		expect(postMessage.mock.calls.map(([data]: unknown[]) => data)).toEqual([
			{ source: BridgeSource.PANEL, commands: [] },
		]);
	});

	it("stops listening and disconnects when disposed", () => {
		const { ports, relay } = setUp();
		fromPage({ source: BridgeSource.PAGE });
		relay[Symbol.dispose]();
		expect(listeners).toHaveLength(0);
		expect(ports[0]?.disconnected).toEqual([true]);
	});
});
