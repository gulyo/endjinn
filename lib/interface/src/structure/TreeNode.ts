import type { TreeNodeDto } from "./TreeNodeDto";
import type { PathTree } from "./PathTree";
import type { Providable } from "../injection";
import type { Alias } from "./Alias";

/**
 * To support structures, certain items support naming.
 * The name is a human-readable identifier, which is unique inside the parent item.
 * This makes it possible to navigate a path of names inside a structure - a tree by definition.
 *
 * Iterating a TreeNode yields its direct children as `[alias, node]` entries in insertion order, like a Map.
 */
export interface TreeNode extends Providable, Iterable<[Alias, TreeNode]> {
	/**
	 * Adds a TreeNode as a child node to this TreeNode
	 * @param node
	 */
	addNode(node: TreeNode): void;

	readonly dto: TreeNodeDto;

	/**
	 * Gets an item contained directly or deeper in the structure.
	 *
	 * Accepts an absolute path.
	 *
	 * As a Manager is a Providable, it might have a path itself. The path of the Manager will be considered a prefix
	 * and removed from the absolute path to retrieve the item by a relative path.
	 * @param path
	 */
	getAbsolute(path: PathTree): TreeNode | undefined;

	/**
	 * Gets a directly contained item
	 * @param uid
	 */
	getNode(uid: Alias): TreeNode | undefined;

	/**
	 * Retrieves an element from the hierarchy as current Manager was the
	 * @param path
	 */
	getRelative(path: PathTree): TreeNode | undefined;
}
