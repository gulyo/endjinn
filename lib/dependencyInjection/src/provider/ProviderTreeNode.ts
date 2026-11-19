import { ProviderBase } from "./ProviderBase";
import type { DTO_TYPE, Provider, TreeNode } from "@endjinn/interface";

export class ProviderTreeNode extends ProviderBase<TreeNode> {
	public constructor(dto: Provider<TreeNode>[typeof DTO_TYPE]) {
		super(dto);
	}
}
