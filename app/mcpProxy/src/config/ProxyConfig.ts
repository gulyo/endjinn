import type { ProviderConfig } from "../provider";

/**
 * The proxy's JSON configuration file.
 */
export interface ProxyConfig {
	/**
	 * Capability providers to serve next to the built-in Engine provider, in registration order.
	 */
	providers?: ProviderConfig[];
}
