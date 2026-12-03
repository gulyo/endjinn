import type { Providable } from "./Providable";

/**
 * Instance creator function for a Providable class.
 */
export interface ProvidableConstructor<TReturn extends Providable = Providable> {
	new (dto: TReturn["dto"]): TReturn;
}
