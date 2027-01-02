import { BridgeSource, KeyCourierDevtools, registerProvidableConstructors } from "@endjinn/devtools";
import { KeyInterceptor } from "@endjinn/engine";
import {
	type CommandCreateCourierDto,
	type CommandDto,
	CommandType,
	type Engine,
	MessageType,
} from "@endjinn/interface";
import { commandHeader } from "@endjinn/util";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { createModuleCommand, createTestEngine, createTestMessage } from "../support";

const ALIAS = "devtools";

const postMessage = vi.fn();
const listeners: ((event: Partial<MessageEvent>) => void)[] = [];

const receive = (data: unknown, source: unknown = globalThis) => {
	listeners.forEach((listener) => {
		listener({ data, source: source as MessageEvent["source"] });
	});
};

const setUp = () => {
	const engine: Engine = createTestEngine();
	registerProvidableConstructors({ providers: engine.sysArgs.providers });
	engine.instruct({
		...commandHeader(),
		type: CommandType.CREATE_COURIER,
		dto: { alias: ALIAS, key: KeyCourierDevtools.DEVTOOLS, interceptors: [{ key: KeyInterceptor.STRUCTURE }] },
	} satisfies CommandCreateCourierDto);
	const instructed = vi.fn<(commands: CommandDto[]) => void>();
	engine.couriers.getSafe(ALIAS).commands?.subscribe(instructed);
	return { engine, instructed };
};

const posted = () =>
	postMessage.mock.calls.map(([message]) => message as { engine: string; message: { type: string } });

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

describe("CourierDevtools", () => {
	it("posts every Message, tagged with the Engine, after the structure", async () => {
		const { engine } = setUp();
		engine.instruct(createModuleCommand(["a"]));
		const message = createTestMessage();
		await engine.transmit(message);
		expect(posted().map(({ message: { type } }) => type)).toEqual([MessageType.SYSTEM_STRUCTURE, message.type]);
		expect(posted().every(({ engine: pUid }) => pUid === engine.pUid)).toBe(true);
		expect(postMessage.mock.calls[0]?.[0]).toMatchObject({ source: BridgeSource.PAGE });
	});

	it("feeds an allowed panel request to the Engine, which answers with the structure", () => {
		const { engine, instructed } = setUp();
		const command = { ...commandHeader(), type: CommandType.REQUEST_STRUCTURE } as CommandDto;
		receive({ source: BridgeSource.PANEL, engine: engine.pUid, commands: [command] });
		expect(instructed).toHaveBeenCalledWith([command]);
	});

	it("drops not allowed Commands, foreign Engines, other windows and other traffic", () => {
		const { instructed } = setUp();
		const request = { ...commandHeader(), type: CommandType.REQUEST_STRUCTURE };
		receive({ source: BridgeSource.PANEL, commands: [createModuleCommand(["x"])] });
		receive({ source: BridgeSource.PANEL, engine: "other", commands: [request] });
		receive({ source: BridgeSource.PANEL, commands: [request] }, {});
		receive({ source: BridgeSource.PAGE, commands: [request] });
		receive("unrelated");
		expect(instructed).not.toHaveBeenCalled();
	});

	it("stops listening when the Courier is deleted", () => {
		const { engine } = setUp();
		expect(listeners).toHaveLength(1);
		engine.instruct({ ...commandHeader(), type: CommandType.DELETE_COURIER, alias: ALIAS });
		expect(listeners).toHaveLength(0);
	});
});
