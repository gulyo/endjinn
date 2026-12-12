import { type ProvidableLibrary, ProviderName } from "@endjinn/interface";
import { addressProviderIdentical, DEFAULT_KEY } from "@endjinn/util";
import { ProvidersNotSetError } from "@endjinn/dependency-injection";
import { SourceRxJs } from "./SourceRxJs";

export const registerProvidableConstructors: ProvidableLibrary["registerProvidableConstructors"] = (args) => {
	const { domain, providers, addressProviderOverride } = args;

	if (!providers) {
		throw new ProvidersNotSetError();
	}

	const override = addressProviderOverride ?? addressProviderIdentical;

	const address = override({ provider: ProviderName.SOURCE, address: { domain, key: DEFAULT_KEY } });
	providers[ProviderName.SOURCE].register({
		...address,
		constructorFn: SourceRxJs,
	});

	return args;
};
