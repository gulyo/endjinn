import type { ProvidableDto } from "./ProvidableDto";

/**
 * Data Transfer Object for Provider
 */
export interface ProviderDto extends ProvidableDto {
	/**
	 * Optional Default Domain.
	 */
	defaultDomain?: string;
	/**
	 * Optional Default Key.
	 */
	defaultKey?: string;
}
