import { type ProvidableLibrary, ProviderName } from "@endjinn/interface";
import { ProvidersNotSetError } from "@endjinn/dependency-injection";
import { addressProviderIdentical, DEFAULT_KEY } from "@endjinn/util";
import { KeyModuleEssential } from "./enumerable";
import { createModuleMarkdown, createModuleToast } from "./module";

/**
 * Entry point for the loader, or for manually registering the kit's `Module`
 * constructors into a fully set up set of providers.
 *
 * Registers every Module of the kit under its `KeyModuleEssential` key. The Modules extend the `Module`
 * registered under the default key, so the library providing it (e.g. `@endjinn/state-redux`) must be registered first.
 *
 * @param args
 */
export const registerProvidableConstructors: ProvidableLibrary["registerProvidableConstructors"] = (args) => {
	const { domain, providers, addressProviderOverride } = args;

	if (!providers) {
		throw new ProvidersNotSetError();
	}

	const override = addressProviderOverride ?? addressProviderIdentical;
	const provider = providers[ProviderName.MODULE];
	const baseClass = provider.resolve(
		override({ provider: ProviderName.MODULE, address: { domain, key: DEFAULT_KEY } }),
	);

	const addressMarkdown = override({
		provider: ProviderName.MODULE,
		address: { domain, key: KeyModuleEssential.MARKDOWN },
	});
	provider.register({
		...addressMarkdown,
		constructorFn: createModuleMarkdown(baseClass),
	});

	const addressToast = override({
		provider: ProviderName.MODULE,
		address: { domain, key: KeyModuleEssential.TOAST },
	});
	provider.register({
		...addressToast,
		constructorFn: createModuleToast(baseClass),
	});

	return args;
};
