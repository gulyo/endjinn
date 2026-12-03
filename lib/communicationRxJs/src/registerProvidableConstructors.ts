import { type ProvidableLibrary, ProviderName } from "@endjinn/interface";
import { DEFAULT_DOMAIN, DEFAULT_KEY } from "@endjinn/util";
import { SourceRxJs } from "./SourceRxJs";
import { ProvidersNotSetError } from "@endjinn/dependency-injection";

export const registerProvidableConstructors: ProvidableLibrary["registerProvidableConstructors"] = (args) => {
	const { domain, providers } = args;

	if (!providers) {
		throw new ProvidersNotSetError();
	}

	const generatorFn = SourceRxJs;
	providers[ProviderName.SOURCE].register({
		domain: domain ?? DEFAULT_DOMAIN,
		key: DEFAULT_KEY,
		constructorFn: generatorFn,
	});

	return args;
};
