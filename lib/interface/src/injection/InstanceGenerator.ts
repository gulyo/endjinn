import type { Providable } from "./Providable";
import { type DTO_TYPE } from "../branding";

/**
 * Instance creator function for a Providable class.
 */
export interface InstanceGenerator {
	(dto: Providable[typeof DTO_TYPE]): Providable;
}
