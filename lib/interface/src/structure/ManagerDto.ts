import { z } from "zod";
import { type DataTransferObject } from "../communication";
import { type ProvidableDto, ProvidableDtoSchema } from "../injection";

/**
 * Standard structure of serializing Managers.
 *
 * The type parameter keeps the declared item type (which may be a Providable entity type, e.g.
 * `ManagerDto<Module>`), so the inferred type stays exactly the declared data structure.
 */
export type ManagerDto<TItem extends DataTransferObject = DataTransferObject> = ProvidableDto & {
	itemContainer: TItem[];
};

/**
 * Standard structure of serializing Managers.
 *
 * Generic schema factory: pass the Zod schema of the Manager's items to get a concrete schema.
 * (For the type-level default, see {@link ManagerDto}.)
 *
 * @param itemSchema - Zod schema describing a contained item.
 */
export function ManagerDtoSchema<TItem extends z.ZodType>(itemSchema: TItem) {
	return ProvidableDtoSchema.extend({
		/**
		 * Container of the serialized items.
		 */
		itemContainer: z.array(itemSchema),
	});
}
