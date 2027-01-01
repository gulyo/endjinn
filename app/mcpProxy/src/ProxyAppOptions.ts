import type { CapabilityProvider } from "./mcp";

/**
 * Settings of a `ProxyApp`.
 */
export interface ProxyAppOptions {
	/**
	 * The host the server binds to; local hosts get DNS rebinding protection on the MCP endpoint.
	 * Default: `PROXY_DEFAULT_HOST`.
	 */
	host?: string;
	/**
	 * Capability providers served next to the Engine provider (e.g. relays of upstream MCP servers, skills).
	 */
	providers?: CapabilityProvider[];
}
