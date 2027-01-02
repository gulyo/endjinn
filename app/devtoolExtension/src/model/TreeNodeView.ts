import type { TreeNodeDto } from "@endjinn/interface";

/**
 * A node of a structure forest, with its children, ready to be rendered as a tree.
 */
export interface TreeNodeView {
	/**
	 * The last item of the node's path.
	 */
	readonly alias: string;
	readonly children: TreeNodeView[];
	readonly dto: TreeNodeDto;
	/**
	 * Unique id of the node within its forest (`ForestBuilder.idOf`).
	 */
	readonly id: string;
}
