import type { Provider } from "./Provider";
import type { Providable } from "./Providable";
import type { Manager } from "../structure";
import type { DataTransferObject } from "../communication";

/**
 * A Registry is a Provider, which keeps track of the provided Providable-s
 */
export interface Registry<
	TItem extends Providable,
	TDto extends DataTransferObject = DataTransferObject,
> extends Provider<TItem, TDto> {
	/**
	 * Manager instance for accessing provided instances
	 */
	readonly manager: Manager<TItem>;
}
