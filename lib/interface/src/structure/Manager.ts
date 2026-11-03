import type { Providable, PUid } from "../injection";
import type { DataTransferObject, Serializable } from "../communication";
import type { ManagerDto } from "./ManagerDto";

/**
 * A helper for keeping track and accessing Providable instances
 */
export interface Manager<TItem extends Providable = Providable, TDto extends DataTransferObject = DataTransferObject>
	extends Providable, Serializable<ManagerDto<TDto>>, Map<PUid, TItem> {
	/**
	 * Filtered Iterable collection of Providable items
	 * @param fn
	 */
	filter(fn: (item: TItem) => boolean): Iterable<TItem>;
}
