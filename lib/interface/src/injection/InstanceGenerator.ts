import type { Providable } from "./Providable";

/**
 * Instance creator function for a Providable class.
 */
export interface InstanceGenerator<TItem extends Providable, TConstructorArgs extends object | undefined = undefined> {
	(params?: TConstructorArgs): TItem;
}
