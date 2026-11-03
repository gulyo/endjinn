import type { Providable, Provider } from "@endjinn/interface";
import { ProviderName } from "../enumerable";

/**
 * This type ensures the actual class contains all required providers
 */
export interface AllProviders extends AllProvidersInner {
	readonly [ProviderName.BLOCK]: Provider<Providable>;
	readonly [ProviderName.BUCKET]: Provider<Providable>;
	readonly [ProviderName.ENGINE]: Provider<Providable>;
	readonly [ProviderName.LAYOUT]: Provider<Providable>;
	readonly [ProviderName.MANAGER_BLOCK]: Provider<Providable>;
	readonly [ProviderName.MANAGER_LAYOUT]: Provider<Providable>;
	readonly [ProviderName.SOURCE]: Provider<Providable>;
}

type AllProvidersInner = { readonly [key in ProviderName]: Provider<Providable> };
