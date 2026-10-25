import type { ProviderKey } from "./ProviderKey";

/**
 * A data structure to register or address instance generators in a Provider.
 */
export interface ProviderAddress {
	/**
	 * Optional scope selector.
	 * Dynamic registration brings up the problem of name collision. To address this issue, Providers support
	 * domains.
	 * All Providers have a default domain. An undefined `domain` property falls back to the default domain.
	 */
	domain?: ProviderKey;
	/**
	 * Unique identifier (per domain) for instance generators
	 */
	key?: ProviderKey;
}
