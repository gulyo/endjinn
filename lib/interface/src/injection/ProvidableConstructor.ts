import type { DataTransferObject } from "../communication";
import type { Providable } from "./Providable";

/**
 * Instance creator function for a Providable class.
 */
export interface ProvidableConstructor<TDto extends DataTransferObject = DataTransferObject> {
	new (dto: TDto): Providable;
}
