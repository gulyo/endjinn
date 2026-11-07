import type { Providable } from "./Providable";
import type { DataTransferObject } from "../communication";

/**
 * Instance creator function for a Providable class.
 */
export interface InstanceGenerator {
	(_: DataTransferObject): Providable;
}
