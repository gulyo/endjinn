import { z } from "zod";

export const AddressProviderSchema = z.object({
	/**
	 * Optional scope selector.
	 * Dynamic registration brings up the problem of name collision. To address this issue, Providers support
	 * domains.
	 * All Providers have a default domain. An undefined `domain` property falls back to the default domain.
	 */
	domain: z.string().optional(),
	/**
	 * Unique identifier (per domain) for instance generators
	 */
	key: z.string().optional(),
});

/**
 * A data structure to register or address instance generators in a Provider.
 */
export type AddressProvider = z.infer<typeof AddressProviderSchema>;
