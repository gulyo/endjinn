import type { TreeNode } from "@endjinn/interface";

/**
 * Called by {@link TreeTraversal} for every node of a tree.
 *
 * The return value is the context handed to the children of the visited node. Returning `undefined` skips the whole
 * subtree of the node.
 */
export type TreeVisitor<TContext> = (node: TreeNode, context: TContext) => TContext | undefined;
