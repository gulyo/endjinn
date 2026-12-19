import type { AddressProviderOverride } from "./AddressProviderOverride";
import type { Engine } from "../engine";

/**
 * Optional domain specific arguments
 */
export interface DomainArgs {
	/**
	 * An override for the inner AddressProviders
	 */
	addressProviderOverride?: AddressProviderOverride;

	/**
	 * Called by an Engine as soon as it receives these domain args. Lets a library bind resources it created for
	 * the domain to the Engine's lifecycle, e.g. by registering a dispose handler on it.
	 */
	onEngine?: (engine: Engine) => void;
}
