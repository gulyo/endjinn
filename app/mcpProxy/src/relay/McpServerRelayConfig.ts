import type { ProviderConfig } from "../provider";
import type { RelayProviderType } from "./RelayProviderType";

/**
 * Contract of the planned upstream MCP server relay: the proxy connects to the server as an MCP client and offers its
 * capabilities to its own clients, next to the Engine tools.
 */
export interface McpServerRelayConfig extends ProviderConfig {
	/**
	 * Extra request headers (e.g. `Authorization`).
	 */
	headers?: Record<string, string>;
	/**
	 * Prepended to the relayed names (`<prefix>_<name>`) to avoid collisions with other providers.
	 */
	prefix?: string;
	type: RelayProviderType.MCP_SERVER;
	/**
	 * Streamable HTTP endpoint of the upstream server.
	 */
	url: string;
}
