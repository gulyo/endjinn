import { type DTO_TYPE, type Module, type ProvidableLibrary, ProviderName } from "@endjinn/interface";
import { createDomainArgs } from "./util";
import { MissingLibraryArgsError } from "./error";
import type { LibraryArgs } from "./interface";
import { ModuleReduxDefault } from "./stateManagement/ModuleReduxDefault";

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
		generatorFn: (dto: Module[typeof DTO_TYPE]) => new ModuleReduxDefault(dto),
	});

	return;
};
