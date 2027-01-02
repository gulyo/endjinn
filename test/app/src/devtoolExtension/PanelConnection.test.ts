import { RelayPanelMessageKind, RelayPortName } from "@app/devtool-extension/enumerable";
import { PanelConnection } from "@app/devtool-extension/panel";
import { BridgeSource } from "@endjinn/devtools";
import { CommandType, type CommandDto, type PUid } from "@endjinn/interface";
import { commandHeader } from "@endjinn/util";
import { describe, expect, it, vi } from "vitest";
import { FakePort } from "../support";

const TAB = 3;

const setUp = () => {
	const ports: FakePort[] = [];
	const connection = new PanelConnection(() => {
		const port = new FakePort(RelayPortName.PANEL);
		ports.push(port);
		return port;
	}, TAB);
	return { connection, ports };
};

describe("PanelConnection", () => {
	it("binds the port to the tab at once", () => {
		const { ports } = setUp();
		expect(ports[0]?.posted).toEqual([{ kind: RelayPanelMessageKind.INIT, tabId: TAB }]);
	});

	it("wraps Commands into a panel request", () => {
		const { connection, ports } = setUp();
		const command = { ...commandHeader(), type: CommandType.REQUEST_STRUCTURE } as CommandDto;
		connection.request([command], "engine" as PUid);
		expect(ports[0]?.posted[1]).toEqual({
			kind: RelayPanelMessageKind.REQUEST,
			request: { commands: [command], engine: "engine", source: BridgeSource.PANEL },
		});
	});

	it("hands page messages to the handlers", () => {
		const { connection, ports } = setUp();
		const handler = vi.fn();
		connection.onMessage(handler);
		ports[0]?.emitMessage({ source: BridgeSource.PAGE });
		expect(handler).toHaveBeenCalledWith({ source: BridgeSource.PAGE });
	});

	it("reconnects and binds again after a disconnect, but not after dispose", () => {
		const { connection, ports } = setUp();
		ports[0]?.emitDisconnect();
		expect(ports).toHaveLength(2);
		expect(ports[1]?.posted).toEqual([{ kind: RelayPanelMessageKind.INIT, tabId: TAB }]);
		connection[Symbol.dispose]();
		ports[1]?.emitDisconnect();
		expect(ports).toHaveLength(2);
		expect(ports[1]?.disconnected).toEqual([true]);
	});
});
