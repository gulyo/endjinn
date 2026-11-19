import {
	type AllProviders,
	type Block,
	type Bucket,
	type Engine,
	type Manager,
	type Module,
	type Providable,
	type Provider,
	ProviderName,
	type Registry,
	type Source,
	type Tagged,
	type Theme,
	type TreeNode,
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
export class ContainerProvider extends Map<ProviderName, Provider<Providable>> implements AllProviders {
	declare [ProviderName.BLOCK]: Registry<Block>;
	declare [ProviderName.BUCKET]: Registry<Bucket>;
	declare [ProviderName.DESIGN]: Provider<Theme>;
	declare [ProviderName.ENGINE]: Registry<Engine>;
	declare [ProviderName.MANAGER]: Provider<Manager>;
	declare [ProviderName.MODULE]: Registry<Module>;
	declare [ProviderName.SOURCE]: Registry<Source>;
	declare [ProviderName.TAGGED]: Provider<Tagged>;
	declare [ProviderName.TREE_NODE]: Provider<TreeNode>;

	public override get(key: ProviderName): Provider<Providable> {
		if (!this.has(key)) {
			throw new UninitializedProviderAccessError();
		}
		return super.get(key) as Provider<Providable>;
	}
}
