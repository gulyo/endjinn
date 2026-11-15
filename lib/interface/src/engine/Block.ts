import type { Providable } from "../injection";
import { type DTO_TYPE } from "../branding";
import type { TreeNode } from "../structure";
import type { BlockDto } from "./BlockDto";

export interface Block extends Providable {
	readonly [DTO_TYPE]: BlockDto;
	readonly node: TreeNode;
}
