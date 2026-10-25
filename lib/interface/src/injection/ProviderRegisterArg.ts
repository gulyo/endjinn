import type { InstanceGenerator } from "./InstanceGenerator";
import type { Providable } from "./Providable";
import type { ProviderAddress } from "./ProviderAddress";

/**
 * Arguments to register a new instance generator function in a Providable.
 */
export interface ProviderRegisterArg<
	TItem extends Providable,
	TConstructorArgs extends object | undefined = undefined,
> extends ProviderAddress {
	/**
	 * A function that actually will generate a new or provide a singleton instance
	 */
	generatorFn: InstanceGenerator<TItem, TConstructorArgs>;
}
