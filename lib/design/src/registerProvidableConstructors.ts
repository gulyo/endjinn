import { type ProvidableLibrary, ProviderName } from "@endjinn/interface";
import { DEFAULT_DOMAIN, DEFAULT_KEY } from "@endjinn/util";
import { Design } from "./Design";
import { ProvidersNotSetError } from "@endjinn/dependency-injection";

export const registerProvidableConstructors: ProvidableLibrary["registerProvidableConstructors"] = (args) => {
	const { domain, providers, addressProviderOverride } = args;

	if (!providers) {
		throw new ProvidersNotSetError();
	}

	const constructorFn = Design;
	const address = addressProviderOverride?.({
		address: {
			domain: domain ?? DEFAULT_DOMAIN,
			key: DEFAULT_KEY,
		},
		provider: ProviderName.THEME,
	}) || {
		domain: domain ?? DEFAULT_DOMAIN,
		key: DEFAULT_KEY,
	};

	providers[ProviderName.THEME].register({
		...address,
		constructorFn,
	});

	return args;
};
