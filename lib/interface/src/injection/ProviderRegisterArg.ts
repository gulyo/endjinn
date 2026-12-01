import type { ProvidableConstructor } from "./ProvidableConstructor";
import type { AddressProvider } from "./AddressProvider";
import type { Providable } from "./Providable";
import { type DTO_TYPE } from "../branding";

/**
 * Arguments to register a new instance generator function in a Providable.
 */
export interface ProviderRegisterArg<TItem extends Providable = Providable> extends AddressProvider {
	/**
	 * A function that actually will generate a new or provide a singleton instance
	 */
	constructorFn: ProvidableConstructor<TItem[typeof DTO_TYPE]>;
}
