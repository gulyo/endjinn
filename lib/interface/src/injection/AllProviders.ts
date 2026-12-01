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
	readonly [ProviderName.BLOCK]: Registry<Block>;
	readonly [ProviderName.BUCKET]: Registry<Bucket>;
	readonly [ProviderName.ENGINE]: Provider<Engine>;
	readonly [ProviderName.INSTRUCTOR]: Provider<Instructor>;
	readonly [ProviderName.MANAGER]: Provider<Manager>;
	readonly [ProviderName.MODULE]: Registry<Module>;
	readonly [ProviderName.PROCESSOR]: Provider<Processor>;
	readonly [ProviderName.SOURCE]: Provider<Source>;
	readonly [ProviderName.TAGGED]: Provider<Tagged>;
	readonly [ProviderName.THEME]: Provider<Theme>;
	readonly [ProviderName.TREE_NODE]: Provider<TreeNode>;
}

export type AllProvidersInner = { readonly [key in ProviderName]: Provider<Providable> };
