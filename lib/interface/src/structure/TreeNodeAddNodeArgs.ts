import type { TreeNode } from "./TreeNode";

/**
 * Arguments of adding a TreeNode to a node tree.
 */
export interface TreeNodeAddNodeArgs {
	/**
	 *
	 */
	node: TreeNode;
	/**
	 * Unique identifier of the node inside the parent node
	 */
	uid: string;
}
