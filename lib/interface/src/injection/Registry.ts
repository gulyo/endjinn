import type { Providable } from "./Providable";
import type { Provider } from "./Provider";
import type { Manager } from "../structure";

/**
 * A Registry is a Provider tha keeps track of the provided Providable instances and O(1) linear access to them.
 */
export interface Registry<TItem extends Providable> extends Provider<TItem> {
	/**
	 * Manager for keeping track of provided instances.
	 */
	readonly manager: Manager<TItem>;
}
