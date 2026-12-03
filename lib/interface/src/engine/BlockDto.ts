import type { ProvidableDto } from "../injection";
import type { TreeNode } from "../structure";

/**
 * Data Transfer Object for Block.
 */
export interface BlockDto extends ProvidableDto {
	/**
	 * DTO of the TreeNode representing this Block in the structure.
	 */
	treeNode: TreeNode["dto"];
}
