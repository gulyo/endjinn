import type { Providable } from "../injection";
import { type DTO_TYPE } from "../branding";
import type { ManagerDto } from "./ManagerDto";
import type { ManagerAddArgs } from "./ManagerAddArgs";

/**
 * A helper for keeping track and accessing Providable instances.
 *
 * Managers use PUid as key by default, but this is not a rule set to stone.
 *
 * `TItem` is the entity type the Manager keeps, `TItemDto` is the serialized (DTO) type of an item,
 * so the declared DTO carries data, not entities.
 */
export interface Manager<TItem extends Providable = Providable, TUid extends string = string>
	extends Providable, Iterable<[TUid, TItem]> {
	/**
	 * Add a new item
	 * @param args
	 */
	add(args: ManagerAddArgs<TItem, TUid>): void;

	/**
	 * Add a new item in a safe way.
	 * Should the `uid` been registered already, this throws Error.
	 * @param args
	 */
	addSafe(args: ManagerAddArgs<TItem, TUid>): void;

	readonly [DTO_TYPE]: ManagerDto<TItem>;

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

	/**
	 * A callback function the Manager will call on all added items.
	 *
	 * Note: Managers are usually helper objects used by for example a Provider. When a Manager initializes from
	 * a dto, it is useful to have a callback the parent object can inject into the process.
	 * @param value
	 */
	setOnAddHandler(value: (uid: TUid, item: TItem) => void): void;
}
