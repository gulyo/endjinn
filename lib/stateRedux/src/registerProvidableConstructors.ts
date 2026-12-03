import { type ProvidableLibrary, ProviderName } from "@endjinn/interface";
import { createDomainArgs } from "./util";
import { MissingLibraryArgsError } from "./error";
import type { LibraryArgs } from "./interface";
import { ModuleRedux } from "./stateManagement";
import { ProvidersNotSetError } from "@endjinn/dependency-injection";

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

	providers[ProviderName.MODULE].register({
		constructorFn: ModuleRedux,
	});

	return args;
};
