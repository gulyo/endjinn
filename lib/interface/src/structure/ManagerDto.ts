import type { Providable, ProvidableDto } from "../injection";
import type { Alias } from "./Alias";

/**
 * Standard structure of serializing Managers.
 *
 * The type parameter keeps the declared item type (which may be a Providable entity type, e.g.
 * `ManagerDto<Module>`), so the inferred type stays exactly the declared data structure.
 */
export interface ManagerDto<TItem extends Providable = Providable> extends ProvidableDto {
	/**
	 * Container of the serialized items.
	 */
	itemContainer?: { uid: Alias; dto: TItem["dto"] }[];
}
