import type { DataTransferObject } from "../communication";
import type { ProvidableDto } from "../injection";

/**
 * Standard structure of serializing Managers.
 *
 * The type parameter keeps the declared item type (which may be a Providable entity type, e.g.
 * `ManagerDto<Module>`), so the inferred type stays exactly the declared data structure.
 */
export type ManagerDto<TItem extends DataTransferObject = DataTransferObject> = ProvidableDto & {
	/**
	 * Container of the serialized items.
	 */
	itemContainer: TItem[];
};
