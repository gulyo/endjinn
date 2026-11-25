import { ProviderName } from "../enumerable";
import type { Provider } from "./Provider";
import type { Providable } from "./Providable";
import type { Registry } from "./Registry";
import type { Block, Engine, Instructor, Processor } from "../engine";
import type { Bucket, Module } from "../stateManagement";
import type { Theme } from "../design";
import type { Manager, TreeNode } from "../structure";
import type { Source } from "../communication";
import type { Tagged } from "./Tagged";

export interface AllProviders extends AllProvidersInner {
	[ProviderName.BLOCK]: Registry<Block>;
	[ProviderName.BUCKET]: Registry<Bucket>;
	[ProviderName.ENGINE]: Registry<Engine>;
	[ProviderName.INSTRUCTOR]: Provider<Instructor>;
	[ProviderName.MANAGER]: Provider<Manager>;
	[ProviderName.MODULE]: Registry<Module>;
	[ProviderName.PROCESSOR]: Provider<Processor>;
	[ProviderName.SOURCE]: Provider<Source>;
	[ProviderName.TAGGED]: Provider<Tagged>;
	[ProviderName.THEME]: Provider<Theme>;
	[ProviderName.TREE_NODE]: Provider<TreeNode>;
}

export type AllProvidersInner = { readonly [key in ProviderName]: Provider<Providable> };
