import type { Providable, Provider } from "@endjinn/interface";
import { ProviderName } from "@endjinn/util";

/**
 * This type ensures the actual class contains all required providers
 */
export type AllProviders = {
	readonly [key in ProviderName]: Provider<Providable>;
};
