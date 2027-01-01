import type { Manager, PathTree, Providable, TreeNode } from "@endjinn/interface";

/**
 * Finds a node in one of the Engine's forests (Renderables, Renderers, Triggers) by its absolute path: the first alias
 * selects the root in the Manager, the rest is resolved inside that tree.
 */
export class ForestLookup {
	/**
	 * @param manager The Manager holding the roots of the forest.
	 * @param path The absolute path of the node.
	 * @returns The node, or `undefined` when the path leads nowhere.
	 */
	public find<TNode extends Providable & TreeNode>(manager: Manager<TNode>, path: PathTree): TNode | undefined {
		const root = manager.get(path[0]);
		if (path.length === 1) {
			return root;
		}
		return root?.getAbsolute(path) as TNode | undefined;
	}
}
