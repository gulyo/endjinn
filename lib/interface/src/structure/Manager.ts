import type { Providable } from "../injection";
import { type DTO_TYPE } from "../branding";
import type { ManagerDto } from "./ManagerDto";
import type { PUid } from "../PUid";

/**
 * A helper for keeping track and accessing Providable instances.
 *
 * Managers use PUid as key by default, but this is not a rule set to stone.
 *
 * `TItem` is the entity type the Manager keeps, `TItemDto` is the serialized (DTO) type of an item,
 * so the declared DTO carries data, not entities.
 */
export interface Manager<TItem extends Providable = Providable, TUid extends string = PUid> extends Providable {
	/**
	 * Add a new item
	 * @param uid
	 * @param item
	 */
	add(uid: TUid, item: TItem): void;

	/**
	 * Add a new item in a safe way.
	 * Should the `uid` been registered already, this throws Error.
	 * @param uid
	 * @param item
	 */
	addSafe(uid: TUid, item: TItem): void;

	readonly [DTO_TYPE]: ManagerDto<TItem[typeof DTO_TYPE]>;

	/**
	 * Filtered Iterable collection of Providable items
	 * @param fn
	 */
	filter(fn: (item: TItem) => boolean): Iterable<TItem>;

	/**
	 * Retrieves a managed item. An unregistered `uid` will produce `undefined`.
	 * @param uid
	 */
	get(uid: TUid): TItem | undefined;

	/**
	 * Safely retrieves a managed item.
	 * Throws Error on unregistered `uid`
	 * @param uid
	 */
	getSafe(uid: TUid): TItem;

	/**
	 * Removes an item from the Manager.
	 * @param uid
	 */
	remove(uid: TUid): boolean;
}
