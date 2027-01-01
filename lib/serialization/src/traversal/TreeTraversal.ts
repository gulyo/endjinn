import type { TreeNode } from "@endjinn/interface";
import type { TreeVisitor } from "./TreeVisitor";

/**
 * Walks a tree of {@link TreeNode}s pre-order and depth-first, children in insertion order.
 *
 * A parent is always visited before its children, so the visit order is also a valid replay (creation) order.
 */
export class TreeTraversal {
	public run<TContext>(root: TreeNode, visitor: TreeVisitor<TContext>, context: TContext): void {
		const childContext = visitor(root, context);
		if (childContext === undefined) {
			return;
		}
		for (const [, child] of root) {
			this.run(child, visitor, childContext);
		}
	}
}
