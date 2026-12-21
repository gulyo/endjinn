import { type ProvidableLibrary, ProviderName } from "@endjinn/interface";
import { ProvidersNotSetError } from "@endjinn/dependency-injection";
import { addressProviderIdentical, DEFAULT_KEY } from "@endjinn/util";
import { KeyTriggerEssential } from "./enumerable";
import { createTriggerDataRelay } from "./trigger";

/**
 * Entry point for the loader, or for manually registering the kit's `Trigger`
 * constructors into a fully set up set of providers.
 *
 * Registers every Trigger of the kit under its `KeyTriggerEssential` key. The Triggers extend the `Trigger`
 * registered under the default key, so the library providing it (`@endjinn/engine`) must be registered first.
 *
 * @param args
 */
export const registerProvidableConstructors: ProvidableLibrary["registerProvidableConstructors"] = (args) => {
	const { domain, providers, addressProviderOverride } = args;

	if (!providers) {
		throw new ProvidersNotSetError();
	}

	const override = addressProviderOverride ?? addressProviderIdentical;
	const provider = providers[ProviderName.TRIGGER];
	const baseClass = provider.resolve(
		override({ provider: ProviderName.TRIGGER, address: { domain, key: DEFAULT_KEY } }),
	);

	const addressDataRelay = override({
		provider: ProviderName.TRIGGER,
		address: { domain, key: KeyTriggerEssential.DATA_RELAY },
	});
	provider.register({
		...addressDataRelay,
		constructorFn: createTriggerDataRelay(baseClass),
	});

	return args;
};
