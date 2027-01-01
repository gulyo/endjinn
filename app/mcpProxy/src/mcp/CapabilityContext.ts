import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import type { ResourceSubscriptions } from "./ResourceSubscriptions";

/**
 * What a `CapabilityProvider` receives for one MCP client session.
 */
export interface CapabilityContext {
	/**
	 * The MCP server of the session, not connected yet: register tools, resources and prompts on it.
	 */
	server: McpServer;
	/**
	 * Resource subscriptions of the session: notify updated resources through it.
	 */
	subscriptions: ResourceSubscriptions;
}
