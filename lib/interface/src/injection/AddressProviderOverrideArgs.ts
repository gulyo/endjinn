import type { AddressProvider } from "./AddressProvider";
import { ProviderName } from "../enumerable";

/**
 * Arguments for a mapper function that translates AddressProviders.
 *
 * Use-case example: In downloaded ProvidableLibraries this makes possible to override AddressProvider-s of
 * the library.
 */
export interface AddressProviderOverrideArgs {
	address?: AddressProvider;
	provider?: ProviderName;
}
