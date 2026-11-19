import { type ProvidableLibrary, ProviderName } from "@endjinn/interface";
import { createDomainArgs, createEngineSlice } from "./util";
import type { LibraryArgs } from "./interface";

const DEFAULT_SLICE_NAME = "_engine_";

export const registerProvidableConstructors: ProvidableLibrary["registerProvidableConstructors"] = ({
	extraArgs,
	providers,
	domain,
	addressProviderOverride,
}) => {
	const { name: nameSuggested, sliceInjectorFn } = extraArgs as LibraryArgs;
	const name = nameSuggested ?? DEFAULT_SLICE_NAME;
	const slice = createEngineSlice({ name });

	const domainArgs = createDomainArgs({ sliceInjectorFn, slice, name, addressProviderOverride });

	providers[ProviderName.MODULE].setDomainSpecificArgs({ args: domainArgs, domain });

	return;
};
