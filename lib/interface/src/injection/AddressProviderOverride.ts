import type { AddressProvider } from "./AddressProvider";

/**
 * A mapper function that translates AddressProviders.
 *
 * Use-case example: In downloaded ProvidableLibraries this makes possible to override AddressProvider-s of
 * the library.
 */
export interface AddressProviderOverride {
	(address?: AddressProvider): AddressProvider;
}
