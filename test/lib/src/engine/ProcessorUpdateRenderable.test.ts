import { KeyProcessor } from "@endjinn/engine";
import { CommandType, type Module } from "@endjinn/interface";
import { commandHeader } from "@endjinn/util";
import { describe, expect, it, vi } from "vitest";
import { createModuleCommand, createTestEngine, provideProcessor } from "../support";

describe("ProcessorUpdateRenderable", () => {
	it("merges the payload into the content of the Module", () => {
		const engine = createTestEngine();
		engine.instruct(createModuleCommand(["a"], { x: 1, y: 2 }));
		const processor = provideProcessor(engine, KeyProcessor.UPDATE_RENDERABLE);
		const result = processor.process({
			...commandHeader(),
			type: CommandType.UPDATE_RENDERABLE,
			path: ["a"],
			payload: { y: 3 },
		});
		expect(result).toBe(true);
		expect((engine.getRenderable(["a"]) as Module).data).toEqual({ x: 1, y: 3 });
	});

	it("notifies the subscribers of the Module", () => {
		const engine = createTestEngine();
		engine.instruct(createModuleCommand(["a"], { x: 1 }));
		const listener = vi.fn();
		engine.getRenderable(["a"])?.observable.subscribe(listener);
		engine.instruct({ ...commandHeader(), type: CommandType.UPDATE_RENDERABLE, path: ["a"], payload: { x: 2 } });
		expect(listener).toHaveBeenCalledTimes(1);
	});

	it("does nothing for a missing path", () => {
		const engine = createTestEngine();
		const processor = provideProcessor(engine, KeyProcessor.UPDATE_RENDERABLE);
		expect(() =>
			processor.process({ ...commandHeader(), type: CommandType.UPDATE_RENDERABLE, path: ["nope"], payload: {} }),
		).not.toThrow();
	});

	it("ignores the Commands of other types", () => {
		const engine = createTestEngine();
		const processor = provideProcessor(engine, KeyProcessor.UPDATE_RENDERABLE);
		expect(processor.process(createModuleCommand(["a"]))).toBe(false);
	});
});
