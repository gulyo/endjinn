import type { AddressProvider } from "./AddressProvider";
import type { Providable } from "./Providable";
import { type DTO_TYPE } from "../branding";

/**
 * Arguments for requesting a new or singleton instance from a Provider.
 */
export interface ProviderProvideArg<TItem extends Providable = Providable> extends AddressProvider {
	/**
	 * Arguments of the generator function
	 */
	dto: TItem[typeof DTO_TYPE];
}
