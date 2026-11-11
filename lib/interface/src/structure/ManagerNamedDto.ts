import { z } from "zod";
import type { DataTransferObject } from "../communication";
import { type ManagerDto, ManagerDtoSchema } from "./ManagerDto";
import type { NamedDto } from "./NamedDto";
import { PathNamedSchema } from "./PathNamed";

/**
 * A Manager that is a named instance, serialized in the standard ManagerDto structure.
 */
export type ManagerNamedDto<TItem extends DataTransferObject = DataTransferObject> = ManagerDto<TItem> & NamedDto;

/**
 * Standard structure of serializing hierarchical (path-based) Managers.
 *
 * Generic schema factory: pass the Zod schema of the Manager's items to get a concrete schema.
 * (For the type-level default, see {@link ManagerNamedDto}.)
 *
 * @param itemSchema - Zod schema describing a contained item.
 */
export function ManagerNamedDtoSchema<TItem extends z.ZodType>(itemSchema: TItem) {
	return ManagerDtoSchema(itemSchema).extend({
		/**
		 * Path of the instance in the hierarchy. Last member of the path becomes the name of the Named instance
		 */
		path: PathNamedSchema,
	});
}
