import { ProviderName } from "../enumerable";
import type { Engine } from "../engine";
import type { Provider } from "./Provider";
import type { Providable } from "./Providable";
import type { Manager } from "../structure";

/**
 * This type ensures the actual class contains all required providers
 */
export interface AllProviders extends AllProvidersInner {
	// readonly [ProviderName.BLOCK]: Provider<Block>;
	readonly [ProviderName.ENGINE]: Provider<Engine>;
	// readonly [ProviderName.LAYOUT]: Provider<Layout>;
	// readonly [ProviderName.SOURCE]: Provider<Source>;
	readonly [ProviderName.MANAGER]: Provider<Manager>;
}

type AllProvidersInner = { readonly [key in ProviderName]?: Provider<Providable> };
