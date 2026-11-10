import type { AddressProvider } from "./AddressProvider";
import type { DataTransferObject } from "../communication";

/**
 * Arguments for requesting a new or singleton instance from a Provider.
 */
export interface ProviderProvideArg<TDto extends DataTransferObject = DataTransferObject> extends AddressProvider {
	/**
	 * Arguments of the generator function
	 */
	dto: TDto;
}
