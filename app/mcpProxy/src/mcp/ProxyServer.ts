import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import type { CapabilityProvider } from "./CapabilityProvider";
import { MCP_SERVER_NAME, MCP_SERVER_VERSION } from "./mcp.constant";
import { ResourceSubscriptions } from "./ResourceSubscriptions";

/**
 * The MCP server of one client session, with the capabilities of every provider registered on it.
 */
export class ProxyServer {
	#closed = false;
	readonly #registrations: Disposable[];
	public readonly server = new McpServer({ name: MCP_SERVER_NAME, version: MCP_SERVER_VERSION });

	public constructor(providers: readonly CapabilityProvider[]) {
		const subscriptions = new ResourceSubscriptions(this.server);
		this.#registrations = providers.map((provider) => provider.register({ server: this.server, subscriptions }));
	}

	/**
	 * Releases the provider registrations and closes the server. Idempotent: closing the server closes its transport,
	 * whose close handler calls this again.
	 */
	public async close(): Promise<void> {
		if (this.#closed) {
			return;
		}
		this.#closed = true;
		this.#registrations.splice(0).forEach((registration) => {
			registration[Symbol.dispose]();
		});
		await this.server.close();
	}
}
