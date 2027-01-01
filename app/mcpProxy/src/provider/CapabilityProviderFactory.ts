import type { CapabilityProvider } from "../mcp";
import type { ProviderConfig } from "./ProviderConfig";

/**
 * Concept: creates capability providers of one `type` from configuration, so the proxy can be extended (upstream MCP
 * servers, skills, project-specific providers) by configuration instead of code changes.
 *
 * Register factories in a `CapabilityProviderRegistry`; each `ProviderConfig` of that `type` becomes one provider.
 */
export interface CapabilityProviderFactory<TConfig extends ProviderConfig = ProviderConfig> {
	/**
	 * @throws Error when the configuration is unusable (checked at proxy start).
	 */
	create(config: TConfig): CapabilityProvider;

	/**
	 * The `ProviderConfig.type` this factory handles. Unique within a registry.
	 */
	readonly type: string;
}
