import { type ProvidableLibrary, ProviderName } from "@endjinn/interface";
import { addressProviderIdentical, DEFAULT_DOMAIN, DEFAULT_KEY } from "@endjinn/util";
import { BuilderContainerProvider } from "./container";
import { ManagerDefault, TreeNodeDefault } from "./structure";
import { TaggedDefault } from "./providable";
import { createModuleDefault } from "./state";

/**
 * Bootstrap entry point for the dependency injection framework.
 *
 * Unlike the other Providable Libraries, this one does not rely on the `providers`
 * member of its args — it creates it. It builds the fully set up provider container
 * (a new one on every call, via `BuilderContainerProvider`), registers the default Providable constructors shipped
 * with the framework, and hands the args on down the chain with `providers` set,
 * so the next `registerProvidableConstructors` in the chain can register into it.
 *
 * @param args
 */
export const registerProvidableConstructors: ProvidableLibrary["registerProvidableConstructors"] = (args) => {
	const { domain, addressProviderOverride } = args;
	const providers = new BuilderContainerProvider().build();

	const override = addressProviderOverride ?? addressProviderIdentical;

	const addressManager = override({
		address: { domain: domain ?? DEFAULT_DOMAIN, key: DEFAULT_KEY },
		provider: ProviderName.MANAGER,
	});
	providers[ProviderName.MANAGER].register({ ...addressManager, constructorFn: ManagerDefault });

	const addressTagged = override({
		address: { domain: domain ?? DEFAULT_DOMAIN, key: DEFAULT_KEY },
		provider: ProviderName.TAGGED,
	});
	providers[ProviderName.TAGGED].register({ ...addressTagged, constructorFn: TaggedDefault });

	const addressTreeNode = override({
		address: { domain: domain ?? DEFAULT_DOMAIN, key: DEFAULT_KEY },
		provider: ProviderName.TREE_NODE,
	});
	providers[ProviderName.TREE_NODE].register({ ...addressTreeNode, constructorFn: TreeNodeDefault });

	const addressModule = override({
		address: { domain: domain ?? DEFAULT_DOMAIN, key: DEFAULT_KEY },
		provider: ProviderName.MODULE,
	});
	const treeNodeClass = providers[ProviderName.TREE_NODE].resolve(addressTreeNode);
	providers[ProviderName.MODULE].register({ ...addressModule, constructorFn: createModuleDefault(treeNodeClass) });

	return { ...args, providers };
};
