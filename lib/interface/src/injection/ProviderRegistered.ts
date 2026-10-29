import type { Provider } from "./Provider";
import type { Providable } from "./Providable";
import type { PUid } from "./PUid";

/**
 * Provider with registered Providables
 */
export interface ProviderRegistered<
	TItem extends Providable,
	TConstructorArgs extends object | undefined = undefined,
> extends Provider<TItem, TConstructorArgs> {
	/**
	 * Filtered Iterable collection of Providable items
	 * @param fn
	 */
	filter(fn: (item: TItem) => boolean): Iterable<TItem>;

	/**
	 * Get Providable item by PUid
	 * @param pUid
	 */
	getItem(pUid: PUid): TItem;
}
