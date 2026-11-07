import type { ProviderAddress } from "./ProviderAddress";
import type { DataTransferObject } from "../communication";

/**
 * Arguments for requesting a new or singleton instance from a Provider.
 */
export interface ProviderProvideArg<TDto extends DataTransferObject = DataTransferObject> extends ProviderAddress {
	/**
	 * Arguments of the generator function
	 */
	dto: TDto;
}
