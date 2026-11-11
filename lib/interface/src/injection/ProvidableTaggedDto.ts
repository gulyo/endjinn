import { z } from "zod";
import { ProvidableDtoSchema } from "./ProvidableDto";

export const ProvidableTaggedDtoSchema = ProvidableDtoSchema.extend({
	/**
	 * List of the Tags this instance has
	 */
	tagContainer: z.array(z.union([z.string(), z.number()])).optional(),
});

/**
 * Providable instance that supports Tags to make filtering easier
 */
export type ProvidableTaggedDto = z.infer<typeof ProvidableTaggedDtoSchema>;
