import { KeyProcessor } from "@endjinn/engine";
import {
	type CommandDeleteRenderableDto,
	CommandType,
	MessageSystemWarningType,
	MessageType,
} from "@endjinn/interface";
import { commandHeader } from "@endjinn/util";
import { describe, expect, it, vi } from "vitest";
import { createModuleCommand, createTestEngine, provideProcessor } from "../support";

const deleteCommand = (path: string[]): CommandDeleteRenderableDto => ({
	...commandHeader(),
	type: CommandType.DELETE_RENDERABLE,
	path: path as [string, ...string[]],
});

describe("ProcessorDeleteRenderable", () => {
	it("disposes the Renderable and its sub-tree", () => {
		const engine = createTestEngine();
		engine.instruct([createModuleCommand(["a"]), createModuleCommand(["a", "b"])]);
		const child = engine.getRenderable(["a", "b"]);
		const handler = vi.fn();
		child?.addDisposeHandler(handler);
		expect(provideProcessor(engine, KeyProcessor.DELETE_RENDERABLE).process(deleteCommand(["a"]))).toBe(true);
		expect(handler).toHaveBeenCalledTimes(1);
		expect(engine.getRenderable(["a"])).toBeUndefined();
	});

	it("deletes a nested Renderable and keeps its parent", () => {
		const engine = createTestEngine();
		engine.instruct([createModuleCommand(["a"]), createModuleCommand(["a", "b"])]);
		engine.instruct(deleteCommand(["a", "b"]));
		expect(engine.getRenderable(["a"])).toBeDefined();
		expect(engine.getRenderable(["a", "b"])).toBeUndefined();
	});

	it("warns with a SYSTEM_WARNING Message when the path leads nowhere", () => {
		const engine = createTestEngine();
		const transmit = vi.spyOn(engine, "transmit").mockResolvedValue();
		const command = deleteCommand(["nope"]);
		expect(provideProcessor(engine, KeyProcessor.DELETE_RENDERABLE).process(command)).toBe(false);
		expect(transmit).toHaveBeenCalledWith(
			expect.objectContaining({
				type: MessageType.SYSTEM_WARNING,
				warning: MessageSystemWarningType.INVALID_PATH,
				payload: ["nope"],
				commandPUid: command.pUid,
				commandType: CommandType.DELETE_RENDERABLE,
			}),
		);
	});

	it("ignores the Commands of other types", () => {
		const engine = createTestEngine();
		expect(provideProcessor(engine, KeyProcessor.DELETE_RENDERABLE).process(createModuleCommand(["a"]))).toBe(false);
	});
});
