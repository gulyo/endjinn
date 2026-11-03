import type { Provider } from "./Provider";
import type { Providable } from "./Providable";
import type { Manager } from "../structure";

/**
 * A Registry is a Provider, which keeps track of the provided Providable-s
 */
export interface Registry<
	TItem extends Providable,
	TConstructorArgs extends object | undefined = undefined,
> extends Provider<TItem, TConstructorArgs> {
	/**
	 * Manager instance for accessing provided instances
	 */
	readonly manager: Manager<TItem>;
}
