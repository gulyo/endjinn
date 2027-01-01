import { localhostHostValidation } from "@modelcontextprotocol/sdk/server/middleware/hostHeaderValidation.js";
import cors from "cors";
import express, { type Express } from "express";
import { EngineController, EngineSessionRegistry } from "./engine";
import { EngineCapabilityProvider } from "./engineCapability";
import { McpSessionController } from "./mcp";
import {
	ENGINE_BODY_LIMIT,
	ENGINE_ENDPOINT,
	LOCAL_HOSTS,
	MCP_BODY_LIMIT,
	MCP_ENDPOINT,
	PROXY_DEFAULT_HOST,
} from "./proxy.constant";
import type { ProxyAppOptions } from "./ProxyAppOptions";

/**
 * The Express app of the proxy, with its two sides:
 *
 * - `POST ENGINE_ENDPOINT` (CORS allowed, for Engines in browsers): Messages of network Couriers;
 * - `POST | GET | DELETE MCP_ENDPOINT`: MCP over Streamable HTTP, offering the Engine provider's capabilities plus the
 *   extra providers of the options.
 */
export class ProxyApp {
	readonly #mcp: McpSessionController;
	public readonly app: Express = express();
	public readonly registry = new EngineSessionRegistry();

	public constructor({ host = PROXY_DEFAULT_HOST, providers = [] }: ProxyAppOptions = {}) {
		this.#mcp = new McpSessionController([new EngineCapabilityProvider(this.registry), ...providers]);
		const engine = new EngineController(this.registry);
		const mcp = express.Router();
		if (LOCAL_HOSTS.includes(host)) {
			mcp.use(localhostHostValidation());
		}
		mcp.use(express.json({ limit: MCP_BODY_LIMIT }));
		mcp.post("/", this.#mcp.handlePost);
		mcp.get("/", this.#mcp.handleSession);
		mcp.delete("/", this.#mcp.handleSession);

		this.app.use(ENGINE_ENDPOINT, cors(), express.json({ limit: ENGINE_BODY_LIMIT }));
		this.app.post(ENGINE_ENDPOINT, engine.handle);
		this.app.use(MCP_ENDPOINT, mcp);
	}

	/**
	 * Ends every MCP session and Engine session.
	 */
	public async close(): Promise<void> {
		await this.#mcp.closeAll();
		this.registry.dispose();
	}
}
