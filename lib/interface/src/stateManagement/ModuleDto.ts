import { z } from "zod";
import { type ProvidableTaggedDto, ProvidableTaggedDtoSchema } from "../injection";
import type { NamedDto } from "../structure";
import { PathNamedSchema } from "../structure";

/**
 * Standard structure of serializing Modules.
 *
 * The type parameter keeps the declared content type exactly (e.g. a state slice interface).
 */
export type ModuleDto<TContent extends object = object> = ProvidableTaggedDto &
	NamedDto & {
		content: TContent;
	};

/**
 * Standard structure of serializing Modules.
 *
 * Generic schema factory: pass the Zod schema of the Module's content to get a concrete schema.
 * (For the type-level default, see {@link ModuleDto}.)
 *
 * @param contentSchema - Zod schema describing the Module's content.
 */
export function ModuleDtoSchema<TContent extends z.ZodType>(contentSchema: TContent) {
	return ProvidableTaggedDtoSchema.extend({
		/**
		 * Path of the instance in the hierarchy. Last member of the path becomes the name of the Named instance
		 */
		path: PathNamedSchema,
		content: contentSchema,
	});
}
