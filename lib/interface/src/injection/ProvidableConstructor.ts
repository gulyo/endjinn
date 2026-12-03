import type { Providable } from "./Providable";
import type { DTO_TYPE } from "../branding";

/**
 * Instance creator function for a Providable class.
 */
export interface ProvidableConstructor<TReturn extends Providable = Providable> {
	new (dto: TReturn[typeof DTO_TYPE]): TReturn;
}
