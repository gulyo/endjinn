import type { AddressProviderOverride } from "./AddressProviderOverride";

/**
 * Optional domain specific arguments
 */
export interface DomainArgs {
	/**
	 * An override for the inner AddressProviders
	 */
	addressProviderOverride?: AddressProviderOverride;
}
