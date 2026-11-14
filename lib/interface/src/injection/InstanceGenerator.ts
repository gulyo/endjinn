import type { DataTransferObject } from "../communication";
import type { Providable } from "./Providable";

/**
 * Instance creator function for a Providable class.
 */
export interface InstanceGenerator<TDto extends DataTransferObject = DataTransferObject> {
	(dto: TDto): Providable;
}
