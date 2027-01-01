import { CommandType, ProviderName, type Area, type Renderer } from "@endjinn/interface";
import { commandHeader } from "@endjinn/util";
import { describe, expect, it } from "vitest";
import { createModuleCommand, createTestEngine, createTestProviders, toPUid } from "../support";

describe("structure() and serialize() of nodes", () => {
	it("ProvidableBase: a new object from the dto with the actual pUid, never the dto", () => {
		const engine = createTestEngine();
		engine.instruct([createModuleCommand(["m"], { a: 1 })]);
		const module = engine.getRenderable(["m"]);
		expect(module?.structure()).not.toBe(module?.dto);
		expect(module?.structure().pUid).toBe(module?.pUid);
	});

	it("keeps the pUid given in the dto", () => {
		const engine = createTestEngine();
		const command = createModuleCommand(["m"]);
		engine.instruct([{ ...command, dto: { ...command.dto, pUid: toPUid("fixed") } }]);
		expect(engine.getRenderable(["m"])?.structure().pUid).toBe("fixed");
	});

	it("Module: structure has no content, serialize has the live content", () => {
		const engine = createTestEngine();
		engine.instruct([createModuleCommand(["m"], { a: 1 })]);
		const module = engine.getRenderable(["m"]);
		module?.update?.({ b: 2 });
		expect(module?.structure()).not.toHaveProperty("content");
		expect(module?.structure()).toMatchObject({ path: ["m"], providerName: ProviderName.MODULE });
		expect(module?.serialize()).toMatchObject({ path: ["m"], content: { a: 1, b: 2 } });
		expect((module?.dto as { content?: unknown } | undefined)?.content).toEqual({ a: 1 });
	});

	it("Block: structure and serialize both leave the payload out", () => {
		const engine = createTestEngine();
		engine.instruct([
			{
				...commandHeader(),
				type: CommandType.CREATE_BLOCK,
				dto: { path: ["b"], content: { x: 1 }, providerName: ProviderName.BLOCK },
			},
		]);
		const block = engine.getRenderable(["b"]);
		expect(block?.structure()).not.toHaveProperty("content");
		expect(block?.serialize()).not.toHaveProperty("content");
		expect(block?.serialize()).toMatchObject({ path: ["b"], providerName: ProviderName.BLOCK });
	});

	it("Renderer: the aliasMap paths are part of the structure", () => {
		const engine = createTestEngine();
		engine.instruct([
			createModuleCommand(["m"]),
			{ ...commandHeader(), type: CommandType.CREATE_RENDERER, dto: { path: ["r"], aliasMap: { content: ["m"] } } },
		]);
		expect(engine.getRenderer(["r"])?.structure()).toMatchObject({ path: ["r"], aliasMap: { content: ["m"] } });
	});

	it("toString() is the JSON of serialize()", () => {
		const engine = createTestEngine();
		engine.instruct([createModuleCommand(["m"], { a: 1 })]);
		const module = engine.getRenderable(["m"]);
		expect(module?.toString()).toBe(JSON.stringify(module?.serialize()));
	});
});

describe("AreaDefault.getEntries()", () => {
	it("keeps the weight and the insertion order", () => {
		const area: Area = createTestProviders()[ProviderName.AREA].provide({ dto: {} });
		const fakeRenderer = () => ({ addDisposeHandler: () => toPUid("h") }) as unknown as Renderer;
		area.setEntry({ alias: "a", renderer: fakeRenderer(), weight: 2 });
		area.setEntry({ alias: "b", renderer: fakeRenderer() });
		expect(area.getEntries().map(({ alias, weight }) => ({ alias, weight }))).toEqual([
			{ alias: "a", weight: 2 },
			{ alias: "b", weight: undefined },
		]);
	});
});
