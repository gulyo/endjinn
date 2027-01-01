import { CommandType, ProviderName, type RenderableDto } from "@endjinn/interface";
import { SnapshotCommandTranslator } from "@endjinn/serialization";
import { describe, expect, it } from "vitest";
import { toPUid } from "../support";

describe("SnapshotCommandTranslator", () => {
	const translate = new SnapshotCommandTranslator().translate.bind(new SnapshotCommandTranslator());

	it("chooses the create Command of a Renderable by its providerName, keeping the list order", () => {
		const commands = translate({
			pUid: toPUid("engine"),
			renderables: [
				{ path: ["m"], providerName: ProviderName.MODULE, content: { a: 1 } } as RenderableDto,
				{ path: ["b"], providerName: ProviderName.BLOCK },
				{ path: ["t"], providerName: ProviderName.TREE_NODE },
			],
			renderers: [],
			triggers: [{ path: ["trigger"], aliasMap: { watched: ["m"] } }],
		});
		expect(commands.map(({ type }) => type)).toEqual([
			CommandType.CREATE_MODULE,
			CommandType.CREATE_BLOCK,
			CommandType.CREATE_RENDERABLE,
			CommandType.CREATE_TRIGGER,
		]);
		expect(commands[0]).toMatchObject({ dto: { path: ["m"], content: { a: 1 } } });
	});

	it("gives a Renderer the area and weight it has in its parent Layout and drops the Layout's areas", () => {
		const commands = translate({
			pUid: toPUid("engine"),
			renderables: [],
			renderers: [
				{ path: ["layout"], areas: { main: [{ alias: "a", weight: 2 }], side: [{ alias: "b" }] } },
				{ path: ["layout", "a"] },
				{ path: ["layout", "b"] },
				{ path: ["layout", "c"] },
			] as never,
			triggers: [],
		});
		expect(commands).toMatchObject([
			{ type: CommandType.CREATE_RENDERER, dto: { path: ["layout"] } },
			{ dto: { path: ["layout", "a"] }, area: "main", weight: 2 },
			{ dto: { path: ["layout", "b"] }, area: "side" },
			{ dto: { path: ["layout", "c"] } },
		]);
		expect(commands[0]).not.toHaveProperty("dto.areas");
		expect(commands[2]).not.toHaveProperty("weight");
		expect(commands[3]).not.toHaveProperty("area");
	});
});
