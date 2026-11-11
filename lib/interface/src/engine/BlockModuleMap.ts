import type { PathNamed } from "../structure";

export type BlockModuleMap<TBlockLabel extends string> = {
	[label in TBlockLabel]: PathNamed;
};
