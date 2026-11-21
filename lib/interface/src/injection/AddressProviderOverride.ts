import type { AddressProvider } from "./AddressProvider";
import type { AddressProviderOverrideArgs } from "./AddressProviderOverrideArgs";

/**
 * A mapper function that translates AddressProviders.
 *
 * Use-case example: In downloaded ProvidableLibraries this makes possible to override AddressProvider-s of
 * the library.
 */
export interface AddressProviderOverride {
	(args?: AddressProviderOverrideArgs): AddressProvider;
}
