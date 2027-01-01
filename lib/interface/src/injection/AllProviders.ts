import { ProviderName } from "../enumerable";
import type { Provider } from "./Provider";
import type { Registry } from "./Registry";
import type { Block, Engine, Instructor, Processor, Trigger } from "../engine";
import type { Module } from "../stateManagement";
import type { Theme } from "../design";
import type { Manager, TreeNode } from "../structure";
import type { Area, Renderer } from "../render";
import type { Source } from "../communication";
import type { Courier, Interceptor } from "../messaging";
import type { Tagged } from "./Tagged";

export type AllProviders = AllProvidersVerified extends true ? AllProvidersShape : never;

/**
 * `true` only if `AllProvidersShape` has exactly one key per `ProviderName` member — and no others.
 */
type AllProvidersCheck = keyof AllProvidersShape extends ProviderName
	? ProviderName extends keyof AllProvidersShape
		? true
		: false
	: false;

type AllProvidersShape = {
	readonly [ProviderName.AREA]: Provider<Area>;
	readonly [ProviderName.BLOCK]: Registry<Block>;
	readonly [ProviderName.COURIER]: Provider<Courier>;
	readonly [ProviderName.ENGINE]: Provider<Engine>;
	readonly [ProviderName.INSTRUCTOR]: Provider<Instructor>;
	readonly [ProviderName.INTERCEPTOR]: Provider<Interceptor>;
	readonly [ProviderName.MANAGER]: Provider<Manager>;
	readonly [ProviderName.MODULE]: Registry<Module>;
	readonly [ProviderName.PROCESSOR]: Provider<Processor>;
	readonly [ProviderName.RENDERER]: Registry<Renderer>;
	readonly [ProviderName.SOURCE]: Provider<Source>;
	readonly [ProviderName.TAGGED]: Provider<Tagged>;
	readonly [ProviderName.THEME]: Provider<Theme>;
	readonly [ProviderName.TREE_NODE]: Provider<TreeNode>;
	readonly [ProviderName.TRIGGER]: Provider<Trigger>;
};

/**
 * Fails to compile (TS2344) when `AllProvidersCheck` is `false`.
 */
type AllProvidersVerified = Assert<AllProvidersCheck>;

type Assert<T extends true> = T;
