import { CommandType } from "@endjinn/interface";
import { commandHeader } from "@endjinn/util";
import { describe, expect, it } from "vitest";
import { createModuleCommand, createTestEngine } from "../support";

describe("Engine.structure() and Engine.serialize()", () => {
	const build = () => {
		const engine = createTestEngine();
		engine.instruct([
			createModuleCommand(["m"], { a: 1 }),
			createModuleCommand(["m", "child"], { b: 2 }),
			createModuleCommand(["other"]),
			{ ...commandHeader(), type: CommandType.CREATE_RENDERER, dto: { path: ["r"], aliasMap: { content: ["m"] } } },
		]);
		return engine;
	};

	it("lists the nodes flat and parent-first", () => {
		const { renderables } = build().structure();
		expect(renderables.map((dto) => dto.path)).toEqual([["m"], ["m", "child"], ["other"]]);
	});

	it("structure has no payload, serialize has the live content", () => {
		const engine = build();
		engine.getRenderable(["m"])?.update?.({ c: 3 });
		expect(engine.structure().renderables.every((dto) => !("content" in dto))).toBe(true);
		expect(engine.serialize().renderables[0]).toMatchObject({ content: { a: 1, c: 3 } });
		expect(engine.serialize().renderables[1]).toMatchObject({ content: { b: 2 } });
	});

	it("carries the pUids and the aliasMap of Renderers", () => {
		const engine = build();
		const snapshot = engine.structure();
		expect(snapshot.pUid).toBe(engine.pUid);
		expect(snapshot.renderables[0].pUid).toBe(engine.getRenderable(["m"])?.pUid);
		expect(snapshot.renderers).toMatchObject([{ path: ["r"], aliasMap: { content: ["m"] } }]);
		expect(snapshot.triggers).toEqual([]);
	});

	it("leaves Couriers and Processors out and does not return the dto", () => {
		const engine = build();
		const snapshot = engine.serialize();
		expect(snapshot).not.toBe(engine.dto);
		expect(Object.keys(snapshot).sort()).toEqual(["pUid", "renderables", "renderers", "triggers"]);
	});
});
