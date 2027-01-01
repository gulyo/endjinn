import { KeyCourier, KeyInterceptor } from "@endjinn/engine";
import {
	type CommandCreateCourierDto,
	type CommandCreateInterceptorDto,
	CommandType,
	type Engine,
	type MessageDto,
	MessageType,
	ProviderName,
} from "@endjinn/interface";
import { commandHeader } from "@endjinn/util";
import { describe, expect, it, vi } from "vitest";
import { createModuleCommand, createTestEngine, createTestMessage } from "../support";

const LISTENED = "listened";

const addListenedCourier = (engine: Engine, withStructure = false) => {
	engine.instruct({
		...commandHeader(),
		type: CommandType.CREATE_COURIER,
		dto: { alias: LISTENED, key: KeyCourier.DIRECT },
	} satisfies CommandCreateCourierDto);
	if (withStructure) {
		engine.instruct({
			...commandHeader(),
			type: CommandType.CREATE_INTERCEPTOR,
			courier: LISTENED,
			dto: { key: KeyInterceptor.STRUCTURE },
		} satisfies CommandCreateInterceptorDto);
	}
	const listener = vi.fn();
	engine.couriers.getSafe(LISTENED).observable.subscribe(listener);
	return () => listener.mock.calls.map(([message]) => message as MessageDto);
};

describe("Engine structure cache", () => {
	it("returns the same snapshot while nothing changes", () => {
		const engine = createTestEngine();
		engine.instruct(createModuleCommand(["a"], { x: 1 }));
		expect(engine.structure()).toBe(engine.structure());
	});

	it("keeps the snapshot when only payloads change", () => {
		const engine = createTestEngine();
		engine.instruct(createModuleCommand(["a"], { x: 1 }));
		const before = engine.structure();
		engine.instruct({ ...commandHeader(), type: CommandType.UPDATE_RENDERABLE, path: ["a"], payload: { x: 2 } });
		expect(engine.structure()).toBe(before);
	});

	it("regenerates the snapshot after a structural Command", () => {
		const engine = createTestEngine();
		engine.instruct(createModuleCommand(["a"]));
		const before = engine.structure();
		engine.instruct(createModuleCommand(["b"]));
		const after = engine.structure();
		expect(after).not.toBe(before);
		expect(after.renderables.map(({ path }) => path)).toEqual([["a"], ["b"]]);
	});

	it("regenerates the snapshot after a Renderable is added directly", () => {
		const engine = createTestEngine();
		const before = engine.structure();
		const module = engine.sysArgs.providers[ProviderName.MODULE].provide({
			dto: { path: ["direct"], content: {}, providerName: ProviderName.MODULE },
		});
		engine.addRenderable(module);
		expect(engine.structure()).not.toBe(before);
	});
});

describe("REQUEST_STRUCTURE", () => {
	it("transmits the cached structure in a SYSTEM_STRUCTURE Message", async () => {
		const engine = createTestEngine();
		const messages = addListenedCourier(engine);
		engine.instruct(createModuleCommand(["a"]));
		engine.instruct({ ...commandHeader(), type: CommandType.REQUEST_STRUCTURE });
		await vi.waitFor(() => {
			expect(messages()).toHaveLength(1);
		});
		const [message] = messages();
		expect(message.type).toBe(MessageType.SYSTEM_STRUCTURE);
		expect(message.type === MessageType.SYSTEM_STRUCTURE && message.structure).toBe(engine.structure());
		expect(message.header.engineId).toBe(engine.pUid);
	});
});

describe("InterceptorStructure", () => {
	it("sends the structure before the first Message, then only after a change", async () => {
		const engine = createTestEngine();
		const messages = addListenedCourier(engine, true);
		await engine.transmit(createTestMessage());
		await engine.transmit(createTestMessage());
		engine.instruct(createModuleCommand(["a"]));
		await engine.transmit(createTestMessage());
		expect(messages().map(({ type }) => type)).toEqual([
			MessageType.SYSTEM_STRUCTURE,
			MessageType.SYSTEM_INIT,
			MessageType.SYSTEM_INIT,
			MessageType.SYSTEM_STRUCTURE,
			MessageType.SYSTEM_INIT,
		]);
	});

	it("counts a requested SYSTEM_STRUCTURE Message as sent", async () => {
		const engine = createTestEngine();
		const messages = addListenedCourier(engine, true);
		engine.instruct({ ...commandHeader(), type: CommandType.REQUEST_STRUCTURE });
		await vi.waitFor(() => {
			expect(messages()).toHaveLength(1);
		});
		await engine.transmit(createTestMessage());
		expect(messages().map(({ type }) => type)).toEqual([MessageType.SYSTEM_STRUCTURE, MessageType.SYSTEM_INIT]);
	});

	it("never sends the structure before SYSTEM_SHUTDOWN", async () => {
		const engine = createTestEngine();
		const messages = addListenedCourier(engine, true);
		await engine.transmit({ ...createTestMessage(), type: MessageType.SYSTEM_SHUTDOWN });
		expect(messages().map(({ type }) => type)).toEqual([MessageType.SYSTEM_SHUTDOWN]);
	});

	it("leaves Couriers without the Interceptor alone", async () => {
		const engine = createTestEngine();
		const messages = addListenedCourier(engine);
		await engine.transmit(createTestMessage());
		expect(messages().map(({ type }) => type)).toEqual([MessageType.SYSTEM_INIT]);
	});
});
