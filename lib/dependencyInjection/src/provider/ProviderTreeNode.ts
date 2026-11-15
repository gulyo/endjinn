import { ProviderBase } from "./ProviderBase";
import type { ProviderDto, TreeNode } from "@endjinn/interface";

export class ProviderTreeNode extends ProviderBase<TreeNode> {
	public constructor(dto: ProviderDto) {
		super(dto);
	}
}
