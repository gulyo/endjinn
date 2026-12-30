import { KeyProcessor } from "@endjinn/engine";
import {
	type CommandCreateTriggerDto,
	type CommandDeleteTriggerDto,
	type CommandPurgeTriggerDto,
	CommandType,
	MessageSystemWarningType,
} from "@endjinn/interface";
import { commandHeader } from "@endjinn/util";
import { describe, expect, it, vi } from "vitest";
import { createModuleCommand, createTestEngine, provideProcessor } from "../support";

const create = (path: [string, ...string[]], aliasMap?: Record<string, [string, ...string[]]>) =>
	({ ...commandHeader(), type: CommandType.CREATE_TRIGGER, dto: { path, aliasMap } }) satisfies CommandCreateTriggerDto;

const remove = (path: [string, ...string[]]) =>
	({ ...commandHeader(), type: CommandType.DELETE_TRIGGER, path }) satisfies CommandDeleteTriggerDto;

const purge = (path: [string, ...string[]]) =>
	({ ...commandHeader(), type: CommandType.PURGE_TRIGGER, path }) satisfies CommandPurgeTriggerDto;

describe("ProcessorCreateTrigger", () => {
	it("adds a root Trigger to the Trigger forest", () => {
		const engine = createTestEngine();
		expect(provideProcessor(engine, KeyProcessor.CREATE_TRIGGER).process(create(["r"]))).toBe(true);
		expect(engine.getTrigger(["r"])).toBeDefined();
	});

	it("adds a nested Trigger to its parent", () => {
		const engine = createTestEngine();
		engine.instruct([create(["r"]), create(["r", "child"])]);
		expect(engine.getTrigger(["r"])?.getNode("child")).toBe(engine.getTrigger(["r", "child"]));
	});

	it("binds the Trigger to the Modules of its alias map", () => {
		const engine = createTestEngine();
		engine.instruct([createModuleCommand(["m"]), create(["r"], { content: ["m"] })]);
		expect(engine.getTrigger(["r"])?.aliasMap["content"]).toBe(engine.getRenderable(["m"]));
	});

	it("ignores the Commands of other types", () => {
		const engine = createTestEngine();
		expect(provideProcessor(engine, KeyProcessor.CREATE_TRIGGER).process(remove(["r"]))).toBe(false);
	});
});

describe("ProcessorDeleteTrigger", () => {
	it("disposes the Trigger, but leaves the Module it watched", () => {
		const engine = createTestEngine();
		engine.instruct([createModuleCommand(["m"]), create(["r"], { content: ["m"] })]);
		expect(provideProcessor(engine, KeyProcessor.DELETE_TRIGGER).process(remove(["r"]))).toBe(true);
		expect(engine.getTrigger(["r"])).toBeUndefined();
		expect(engine.getRenderable(["m"])).toBeDefined();
	});

	it("warns when the path leads nowhere", () => {
		const engine = createTestEngine();
		const transmit = vi.spyOn(engine, "transmit").mockResolvedValue();
		expect(provideProcessor(engine, KeyProcessor.DELETE_TRIGGER).process(remove(["nope"]))).toBe(false);
		expect(transmit).toHaveBeenCalledWith(
			expect.objectContaining({ warning: MessageSystemWarningType.INVALID_PATH, payload: ["nope"] }),
		);
	});
});

describe("ProcessorPurgeTrigger", () => {
	it("deletes the Trigger together with the Modules it is bound to", () => {
		const engine = createTestEngine();
		engine.instruct([createModuleCommand(["m"]), create(["r"], { content: ["m"] })]);
		expect(provideProcessor(engine, KeyProcessor.PURGE_TRIGGER).process(purge(["r"]))).toBe(true);
		expect(engine.getRenderable(["m"])).toBeUndefined();
		expect(engine.getTrigger(["r"])).toBeUndefined();
	});

	it("deletes a Trigger that is bound to nothing directly", () => {
		const engine = createTestEngine();
		engine.instruct(create(["r"]));
		engine.instruct(purge(["r"]));
		expect(engine.getTrigger(["r"])).toBeUndefined();
	});

	it("warns when the path leads nowhere", () => {
		const engine = createTestEngine();
		const transmit = vi.spyOn(engine, "transmit").mockResolvedValue();
		expect(provideProcessor(engine, KeyProcessor.PURGE_TRIGGER).process(purge(["nope"]))).toBe(false);
		expect(transmit).toHaveBeenCalledWith(
			expect.objectContaining({ warning: MessageSystemWarningType.INVALID_PATH, payload: ["nope"] }),
		);
	});
});
