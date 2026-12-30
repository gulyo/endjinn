import { KeyProcessor } from "@endjinn/engine";
import {
	type CommandCreateRendererDto,
	type CommandDeleteRendererDto,
	type CommandPurgeRendererDto,
	CommandType,
	MessageSystemWarningType,
} from "@endjinn/interface";
import { commandHeader } from "@endjinn/util";
import { describe, expect, it, vi } from "vitest";
import { createModuleCommand, createTestEngine, provideProcessor } from "../support";

const create = (path: [string, ...string[]], aliasMap?: Record<string, [string, ...string[]]>) =>
	({
		...commandHeader(),
		type: CommandType.CREATE_RENDERER,
		dto: { path, aliasMap },
	}) satisfies CommandCreateRendererDto;

const remove = (path: [string, ...string[]]) =>
	({ ...commandHeader(), type: CommandType.DELETE_RENDERER, path }) satisfies CommandDeleteRendererDto;

const purge = (path: [string, ...string[]]) =>
	({ ...commandHeader(), type: CommandType.PURGE_RENDERER, path }) satisfies CommandPurgeRendererDto;

describe("ProcessorCreateRenderer", () => {
	it("adds a root Renderer to the Renderer forest", () => {
		const engine = createTestEngine();
		expect(provideProcessor(engine, KeyProcessor.CREATE_RENDERER).process(create(["r"]))).toBe(true);
		expect(engine.getRenderer(["r"])).toBeDefined();
	});

	it("adds a nested Renderer to its parent", () => {
		const engine = createTestEngine();
		engine.instruct([create(["r"]), create(["r", "child"])]);
		expect(engine.getRenderer(["r"])?.getNode("child")).toBe(engine.getRenderer(["r", "child"]));
	});

	it("binds the Renderer to the Modules of its alias map", () => {
		const engine = createTestEngine();
		engine.instruct([createModuleCommand(["m"]), create(["r"], { content: ["m"] })]);
		expect(engine.getRenderer(["r"])?.aliasMap["content"]).toBe(engine.getRenderable(["m"]));
	});

	it("ignores the Commands of other types", () => {
		const engine = createTestEngine();
		expect(provideProcessor(engine, KeyProcessor.CREATE_RENDERER).process(remove(["r"]))).toBe(false);
	});
});

describe("ProcessorDeleteRenderer", () => {
	it("disposes the Renderer, but leaves the Module it watched", () => {
		const engine = createTestEngine();
		engine.instruct([createModuleCommand(["m"]), create(["r"], { content: ["m"] })]);
		expect(provideProcessor(engine, KeyProcessor.DELETE_RENDERER).process(remove(["r"]))).toBe(true);
		expect(engine.getRenderer(["r"])).toBeUndefined();
		expect(engine.getRenderable(["m"])).toBeDefined();
	});

	it("warns when the path leads nowhere", () => {
		const engine = createTestEngine();
		const transmit = vi.spyOn(engine, "transmit").mockResolvedValue();
		expect(provideProcessor(engine, KeyProcessor.DELETE_RENDERER).process(remove(["nope"]))).toBe(false);
		expect(transmit).toHaveBeenCalledWith(
			expect.objectContaining({ warning: MessageSystemWarningType.INVALID_PATH, payload: ["nope"] }),
		);
	});
});

describe("ProcessorPurgeRenderer", () => {
	it("deletes the Renderer together with the Modules it is bound to", () => {
		const engine = createTestEngine();
		engine.instruct([createModuleCommand(["m"]), create(["r"], { content: ["m"] })]);
		expect(provideProcessor(engine, KeyProcessor.PURGE_RENDERER).process(purge(["r"]))).toBe(true);
		expect(engine.getRenderable(["m"])).toBeUndefined();
		expect(engine.getRenderer(["r"])).toBeUndefined();
	});

	it("deletes a Renderer that is bound to nothing directly", () => {
		const engine = createTestEngine();
		engine.instruct(create(["r"]));
		engine.instruct(purge(["r"]));
		expect(engine.getRenderer(["r"])).toBeUndefined();
	});

	it("warns when the path leads nowhere", () => {
		const engine = createTestEngine();
		const transmit = vi.spyOn(engine, "transmit").mockResolvedValue();
		expect(provideProcessor(engine, KeyProcessor.PURGE_RENDERER).process(purge(["nope"]))).toBe(false);
		expect(transmit).toHaveBeenCalledWith(
			expect.objectContaining({ warning: MessageSystemWarningType.INVALID_PATH, payload: ["nope"] }),
		);
	});
});
