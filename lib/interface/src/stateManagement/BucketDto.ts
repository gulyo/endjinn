import type { Manager, TreeNode } from "../structure";
import type { ProvidableDto } from "../injection";
import type { DTO_TYPE } from "../branding";
import type { Module } from "./Module";

export interface BucketDto extends ProvidableDto {
	modules: Manager<Module>[typeof DTO_TYPE];

	/**
	 * DTO of the TreeNode representing this Bucket in the structure.
	 */
	treeNode: TreeNode[typeof DTO_TYPE];
}
