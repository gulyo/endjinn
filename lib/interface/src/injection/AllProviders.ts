import type { Providable, Provider } from "@endjinn/interface";
import { ProviderName } from "../enumerable";
import type { Engine } from "../engine";

/**
 * This type ensures the actual class contains all required providers
 */
export interface AllProviders extends AllProvidersInner {
	readonly [ProviderName.ENGINE]: Provider<Engine>;
}

type AllProvidersInner = { readonly [key in ProviderName]: Provider<Providable> };
