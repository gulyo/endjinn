import { z } from "zod";
import { ProvidableDtoSchema } from "../injection";
import { NamedDtoSchema, PathNamedSchema } from "../structure";

export const BlockDtoSchema = ProvidableDtoSchema.extend(NamedDtoSchema.shape).extend({
	/**
	 * A mapping between the inner labels of the Block and actual Modules
	 */
	blockModuleMap: z.record(z.string(), PathNamedSchema),
});

/**
 * Data Transfer Object for Block.
 *
 * The `BLOCK_LABEL` branding is a deliberate phantom (non-runtime) symbol, so it is kept at the
 * type level only and is intentionally not part of the runtime schema.
 */
export type BlockDto = z.infer<typeof BlockDtoSchema>;
