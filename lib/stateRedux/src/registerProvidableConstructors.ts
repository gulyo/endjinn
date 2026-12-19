import { type ProvidableLibrary, ProviderName } from "@endjinn/interface";
import { createDomainArgs } from "./util";
import { MissingLibraryArgsError } from "./error";
import type { LibraryArgs } from "./interface";
import { createModuleRedux } from "./stateManagement";
import { createModuleBase, ProvidersNotSetError } from "@endjinn/dependency-injection";
import { addressProviderIdentical, DEFAULT_DOMAIN, DEFAULT_KEY } from "@endjinn/util";

export const registerProvidableConstructors: ProvidableLibrary<LibraryArgs>["registerProvidableConstructors"] = (
	args,
) => {
	const { libraryArgs, providers, domain, addressProviderOverride } = args;

	if (!libraryArgs) {
		throw new MissingLibraryArgsError();
	}
	if (!providers) {
		throw new ProvidersNotSetError();
	}
	const { name, sliceInjectorFn } = libraryArgs;

	const domainArgs = createDomainArgs({ sliceInjectorFn, name, addressProviderOverride });

	providers[ProviderName.MODULE].setDomainSpecificArgs({ args: domainArgs, domain });
	providers[ProviderName.ENGINE].setDomainSpecificArgs({ args: domainArgs, domain });

	const override = addressProviderOverride ?? addressProviderIdentical;

	const address = override({
		provider: ProviderName.MODULE,
		address: { domain: DEFAULT_DOMAIN, key: DEFAULT_KEY },
	});

	const treeNodeClass = providers[ProviderName.TREE_NODE].resolve(override());
	providers[ProviderName.MODULE].register({
		...address,
		constructorFn: createModuleRedux(createModuleBase(treeNodeClass)),
	});

	return args;
};
