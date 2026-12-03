import type { ProvidableDto } from "../injection";
import type { TreeNode } from "../structure";
import type { DTO_TYPE } from "../branding";

/**
 * Data Transfer Object for Block.
 *
 * The `BLOCK_LABEL` branding is a deliberate phantom (non-runtime) symbol, so it is kept at the
 * type level only.
 */
export interface BlockDto extends ProvidableDto {
	/**
	 * DTO of the TreeNode representing this Block in the structure.
	 */
	treeNode: TreeNode[typeof DTO_TYPE];
}
