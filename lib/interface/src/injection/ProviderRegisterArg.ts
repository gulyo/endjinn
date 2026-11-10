import type { InstanceGenerator } from "./InstanceGenerator";
import type { AddressProvider } from "./AddressProvider";

/**
 * Arguments to register a new instance generator function in a Providable.
 */
export interface ProviderRegisterArg extends AddressProvider {
	/**
	 * A function that actually will generate a new or provide a singleton instance
	 */
	generatorFn: InstanceGenerator;
}
