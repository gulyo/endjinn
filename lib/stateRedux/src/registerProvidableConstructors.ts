import { type ProvidableLibrary, ProviderName } from "@endjinn/interface";
import { createDomainArgs } from "./util";
import { MissingLibraryArgsError } from "./error";
import type { LibraryArgs } from "./interface";
import { ModuleRedux } from "./stateManagement";

export const registerProvidableConstructors: ProvidableLibrary<LibraryArgs>["registerProvidableConstructors"] = ({
	libraryArgs,
	providers,
	domain,
	addressProviderOverride,
}) => {
	if (!libraryArgs) {
		throw new MissingLibraryArgsError();
	}
	const { name, sliceInjectorFn } = libraryArgs;

	const domainArgs = createDomainArgs({ sliceInjectorFn, name, addressProviderOverride });

	providers[ProviderName.MODULE].setDomainSpecificArgs({ args: domainArgs, domain });

	providers[ProviderName.MODULE].register({
		constructorFn: ModuleRedux,
	});

	return;
};
