import type { ProvidableDto } from "./ProvidableDto";
import type { ProviderKey } from "./ProviderKey";

/**
 * Data Transfer Object for Provider
 */
export interface ProviderDto extends ProvidableDto {
	/**
	 * Optional Default Domain.
	 */
	defaultDomain?: ProviderKey;
	/**
	 * Optional Default Key.
	 */
	defaultKey?: ProviderKey;
}
