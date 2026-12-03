import type { Providable } from "../injection";
import type { TreeNode } from "./TreeNode";

/**
 * A Providable item that owns the TreeNode it belongs to, so it can be located and
 * addressed inside its structure - a tree by definition.
 */
export interface TreeNodeItem<TItem extends Providable = Providable> {
	/**
	 * The TreeNode representing this item in its structure.
	 */
	readonly treeNode: TreeNode<TItem>;
}
