import type { Block, TreeNodeAddNodeArgs } from "@endjinn/interface";

export interface BlockBaseAddBlockArgs extends TreeNodeAddNodeArgs {
	node: Block;
}
