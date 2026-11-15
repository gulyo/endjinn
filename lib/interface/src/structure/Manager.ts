import type { Providable } from "../injection";
import { type DTO_TYPE } from "../branding";
import type { ManagerDto } from "./ManagerDto";
import type { PUid } from "../PUid";

/**
 * A helper for keeping track and accessing Providable instances.
 *
 * `TItem` is the entity type the Manager keeps, `TItemDto` is the serialized (DTO) type of an item,
 * so the declared DTO carries data, not entities.
 */
export interface Manager<TItem extends Providable = Providable> extends Providable {
	/**
	 * Add a new item
	 * @param item
	 */
	add(item: TItem): void;

	readonly [DTO_TYPE]: ManagerDto<TItem[typeof DTO_TYPE]>;

	/**
	 * Filtered Iterable collection of Providable items
	 * @param fn
	 */
	filter(fn: (item: TItem) => boolean): Iterable<TItem>;

	/**
	 * Retrieves a managed item. An unregistered pUid will produce `undefined`.
	 * @param pUid
	 */
	get(pUid: PUid): TItem | undefined;

	/**
	 * Removes an item from the Manager.
	 * @param pUid
	 */
	remove(pUid: PUid): boolean;
}
