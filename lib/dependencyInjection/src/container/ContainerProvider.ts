import {
	type AllProviders,
	type Area,
	type Block,
	type Courier,
	type Engine,
	type Instructor,
	type Interceptor,
	type Manager,
	type Module,
	type Processor,
	type Provider,
	ProviderName,
	type Registry,
	type Renderer,
	type Source,
	type Tagged,
	type Theme,
	type TreeNode,
	type Trigger,
} from "@endjinn/interface";
import { UninitializedProviderAccessError } from "../error";

/**
 * This tool provides safe access to Providers.
 *
 * However, there is a trick to it: Not all Providers are instantiated during initialization, yet some of them should
 * be present already to create other Provider instances. (E.g.: `Registry` needs a `Manager`, thus the
 * `ProviderName.MANAGER` instance needs to be there.) To keep the "runtime" type rules intact, this class
 * does a runtime check instead of compile time check. Use it carefully, or expect runtime errors :)
 *
 */
export class ContainerProvider implements AllProviders {
	declare public [ProviderName.AREA]: Provider<Area>;
	declare public [ProviderName.BLOCK]: Registry<Block>;
	declare public [ProviderName.COURIER]: Provider<Courier>;
	declare public [ProviderName.ENGINE]: Provider<Engine>;
	declare public [ProviderName.INSTRUCTOR]: Provider<Instructor>;
	declare public [ProviderName.INTERCEPTOR]: Provider<Interceptor>;
	declare public [ProviderName.MANAGER]: Provider<Manager>;
	declare public [ProviderName.MODULE]: Registry<Module>;
	declare public [ProviderName.PROCESSOR]: Provider<Processor>;
	declare public [ProviderName.RENDERER]: Registry<Renderer>;
	declare public [ProviderName.SOURCE]: Provider<Source>;
	declare public [ProviderName.TAGGED]: Provider<Tagged>;
	declare public [ProviderName.THEME]: Provider<Theme>;
	declare public [ProviderName.TREE_NODE]: Provider<TreeNode>;
	declare public [ProviderName.TRIGGER]: Provider<Trigger>;

	public constructor() {
		return new Proxy<ContainerProvider>(this, {
			get: (_, p: ProviderName) => {
				if (!Reflect.has(this, p)) {
					throw new UninitializedProviderAccessError();
				}
				return this[p];
			},
		});
	}
}
