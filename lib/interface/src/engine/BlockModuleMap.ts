import type { PathTree } from "../structure";

export type BlockModuleMap<TBlockLabel extends string> = {
	[label in TBlockLabel]: PathTree;
};
