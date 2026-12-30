import { KeyProcessor } from "@endjinn/engine";
import { type CommandDto, CommandType } from "@endjinn/interface";
import { commandHeader } from "@endjinn/util";
import { describe, expect, it } from "vitest";
import { createModuleCommand, createTestEngine, provideProcessor } from "../support";

describe("ProcessorCreateRenderable", () => {
	it("creates a root Module in the Renderable forest", () => {
		const engine = createTestEngine();
		const processor = provideProcessor(engine, KeyProcessor.CREATE_RENDERABLE);
		expect(processor.process(createModuleCommand(["a"], { x: 1 }))).toBe(true);
		expect(engine.getRenderable(["a"])?.dto.path).toEqual(["a"]);
	});

	it("creates a nested Module as a child of its parent", () => {
		const engine = createTestEngine();
		engine.instruct([
			createModuleCommand(["a"]),
			createModuleCommand(["a", "b"]),
			createModuleCommand(["a", "b", "c"]),
		]);
		expect(engine.getRenderable(["a", "b", "c"])).toBeDefined();
		expect(engine.getRenderable(["a", "b"])?.getNode("c")).toBe(engine.getRenderable(["a", "b", "c"]));
	});

	it("is reached through the Instructor of the Engine", () => {
		const engine = createTestEngine();
		engine.instruct(createModuleCommand(["a"]));
		expect(engine.renderables.get("a")).toBeDefined();
	});

	it("ignores the Commands of other types", () => {
		const engine = createTestEngine();
		const processor = provideProcessor(engine, KeyProcessor.CREATE_RENDERABLE);
		const other: CommandDto = { ...commandHeader(), type: CommandType.DELETE_RENDERABLE, path: ["a"] };
		expect(processor.process(other)).toBe(false);
	});
});
