/**
 * Configuration of one capability provider: `type` selects the `CapabilityProviderFactory`, every other property is
 * the factory's own option. Must stay JSON-serializable, because it comes from the proxy's configuration file.
 */
export interface ProviderConfig {
	[option: string]: unknown;
	type: string;
}
