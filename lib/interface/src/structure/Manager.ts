import type { Providable } from "../injection";
import { type DTO_TYPE } from "../branding";
import type { ManagerDto } from "./ManagerDto";
import type { PUid } from "../PUid";

/**
 * A helper for keeping track and accessing Providable instances
 */
export interface Manager<TItem extends Providable = Providable> extends Providable, Map<PUid, TItem> {
	readonly [DTO_TYPE]: ManagerDto<TItem>;

	/**
	 * Filtered Iterable collection of Providable items
	 * @param fn
	 */
	filter(fn: (item: TItem) => boolean): Iterable<TItem>;
}
