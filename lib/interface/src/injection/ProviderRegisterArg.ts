import type { InstanceGenerator } from "./InstanceGenerator";
import type { ProviderAddress } from "./ProviderAddress";

/**
 * Arguments to register a new instance generator function in a Providable.
 */
export interface ProviderRegisterArg extends ProviderAddress {
	/**
	 * A function that actually will generate a new or provide a singleton instance
	 */
	generatorFn: InstanceGenerator;
}
