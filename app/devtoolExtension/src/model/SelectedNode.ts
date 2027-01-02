import type { ForestName } from "../enumerable";

/**
 * The node selected in the structure trees.
 */
export interface SelectedNode {
	readonly forest: ForestName;
	/**
	 * The node id (`ForestBuilder.idOf` of its path).
	 */
	readonly id: string;
}
