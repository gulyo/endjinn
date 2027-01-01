import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { SubscribeRequestSchema, UnsubscribeRequestSchema } from "@modelcontextprotocol/sdk/types.js";

/**
 * Handles `resources/subscribe` / `resources/unsubscribe` for one MCP session (the SDK's `McpServer` does not) and
 * sends `notifications/resources/updated` for subscribed resources only.
 *
 * Must be created before the server connects, because it registers the `resources.subscribe` capability.
 */
export class ResourceSubscriptions {
	readonly #server: McpServer;
	readonly #uris = new Set<string>();

	public constructor(server: McpServer) {
		this.#server = server;
		server.server.registerCapabilities({ resources: { subscribe: true } });
		server.server.setRequestHandler(SubscribeRequestSchema, (request) => {
			this.#uris.add(request.params.uri);
			return {};
		});
		server.server.setRequestHandler(UnsubscribeRequestSchema, (request) => {
			this.#uris.delete(request.params.uri);
			return {};
		});
	}

	/**
	 * Notifies the client that the resource at `uri` changed, if it subscribed to it.
	 */
	public async notifyUpdated(uri: string): Promise<void> {
		if (this.#uris.has(uri) && this.#server.isConnected()) {
			await this.#server.server.sendResourceUpdated({ uri });
		}
	}
}
