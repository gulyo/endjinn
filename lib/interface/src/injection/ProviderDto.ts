import { z } from "zod";
import { ProvidableDtoSchema } from "./ProvidableDto";

export const ProviderDtoSchema = ProvidableDtoSchema.extend({
	/**
	 * Optional Default Domain.
	 */
	defaultDomain: z.string().optional(),
	/**
	 * Optional Default Key.
	 */
	defaultKey: z.string().optional(),
});

/**
 * Data Transfer Object for Provider
 */
export type ProviderDto = z.infer<typeof ProviderDtoSchema>;
