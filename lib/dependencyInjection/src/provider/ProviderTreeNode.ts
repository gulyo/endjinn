import { ProviderBase } from "./ProviderBase";
import type { Provider, TreeNode } from "@endjinn/interface";

export class ProviderTreeNode extends ProviderBase<TreeNode> {
	public constructor(dto: Provider<TreeNode>["dto"]) {
		super(dto);
	}
}
