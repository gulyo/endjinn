import { ForestBuilder } from "@app/devtool-extension/model";
import type { TreeNodeDto } from "@endjinn/interface";
import { describe, expect, it } from "vitest";

const node = (...path: [string, ...string[]]): TreeNodeDto => ({ key: "k", path });

describe("ForestBuilder", () => {
	it("nests a parent-first list by path", () => {
		const forest = new ForestBuilder().build([node("a"), node("a", "b"), node("a", "b", "c"), node("d")]);
		expect(forest.map(({ alias }) => alias)).toEqual(["a", "d"]);
		expect(forest[0]?.children[0]?.alias).toBe("b");
		expect(forest[0]?.children[0]?.children[0]?.dto.path).toEqual(["a", "b", "c"]);
	});

	it("makes nodes without a listed parent roots", () => {
		const forest = new ForestBuilder().build([node("x", "y")]);
		expect(forest.map(({ alias }) => alias)).toEqual(["y"]);
	});

	it("gives distinct ids to paths that join alike", () => {
		const builder = new ForestBuilder();
		expect(builder.idOf(["a/b"])).not.toBe(builder.idOf(["a", "b"]));
	});
});
