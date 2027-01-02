import { type ProvidableLibrary, ProviderName } from "@endjinn/interface";
import { ProvidableBase, ProvidersNotSetError } from "@endjinn/dependency-injection";
import { addressProviderIdentical } from "@endjinn/util";
import { createCourierDevtools } from "./courier";
import { KeyCourierDevtools } from "./enumerable";

export const registerProvidableConstructors: ProvidableLibrary["registerProvidableConstructors"] = (args) => {
	const { domain, providers, addressProviderOverride } = args;

	if (!providers) {
		throw new ProvidersNotSetError();
	}

	const override = addressProviderOverride ?? addressProviderIdentical;
	const address = override({
		address: { key: KeyCourierDevtools.DEVTOOLS, domain },
		provider: ProviderName.COURIER,
	});
	providers[ProviderName.COURIER].register({ ...address, constructorFn: createCourierDevtools(ProvidableBase) });

	return args;
};
