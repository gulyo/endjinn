import { TreeNodeDefault } from "@endjinn/dependency-injection";
import type { PathTree } from "@endjinn/interface";
import { TreeTraversal } from "@endjinn/serialization";
import { describe, expect, it } from "vitest";

const node = (path: string[]) => new TreeNodeDefault({ path: path as unknown as PathTree });

const buildTree = () => {
	const root = node(["root"]);
	const a = node(["root", "a"]);
	const b = node(["root", "b"]);
	const a1 = node(["root", "a", "a1"]);
	root.addNode(a);
	root.addNode(b);
	a.addNode(a1);
	return { root, a, b, a1 };
};

describe("TreeNodeDefault iteration", () => {
	it("yields the direct children as [alias, node] in insertion order", () => {
		const { root, a, b } = buildTree();
		expect(Array.from(root)).toEqual([
			["a", a],
			["b", b],
		]);
	});

	it("yields nothing for a leaf", () => {
		expect(Array.from(node(["leaf"]))).toEqual([]);
	});
});

describe("TreeTraversal", () => {
	it("visits pre-order, parent first", () => {
		const { root, a, b, a1 } = buildTree();
		const visited: unknown[] = [];
		new TreeTraversal().run(
			root,
			(current, context: unknown[]) => {
				context.push(current);
				return context;
			},
			visited,
		);
		expect(visited).toEqual([root, a, a1, b]);
	});

	it("hands the returned context to the children", () => {
		const { root } = buildTree();
		const depths: number[] = [];
		new TreeTraversal().run(
			root,
			(_current, depth: number) => {
				depths.push(depth);
				return depth + 1;
			},
			0,
		);
		expect(depths).toEqual([0, 1, 2, 1]);
	});

	it("skips the subtree when the visitor returns undefined", () => {
		const { root, a, b } = buildTree();
		const visited: unknown[] = [];
		new TreeTraversal().run(
			root,
			(current, context: unknown[]) => {
				context.push(current);
				return current === a ? undefined : context;
			},
			visited,
		);
		expect(visited).toEqual([root, a, b]);
	});
});
