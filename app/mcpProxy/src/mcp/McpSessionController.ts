import { randomUUID } from "node:crypto";
import { StreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/streamableHttp.js";
import { isInitializeRequest } from "@modelcontextprotocol/sdk/types.js";
import type { Request, Response } from "express";
import type { CapabilityProvider } from "./CapabilityProvider";
import { HTTP_STATUS_BAD_REQUEST, JSON_RPC_INVALID_REQUEST, MCP_SESSION_HEADER } from "./mcp.constant";
import { ProxyServer } from "./ProxyServer";

interface McpSession {
	proxy: ProxyServer;
	transport: StreamableHTTPServerTransport;
}

/**
 * Serves MCP over Streamable HTTP with sessions: an `initialize` request creates a session with its own `ProxyServer`;
 * later requests (POST, GET for the notification stream, DELETE to end) find it by the `mcp-session-id` header.
 */
export class McpSessionController {
	readonly #providers: readonly CapabilityProvider[];
	readonly #sessions = new Map<string, McpSession>();

	/**
	 * Express handler of `POST`: routes to the session, or starts one for an `initialize` request.
	 */
	public readonly handlePost = async (request: Request, response: Response): Promise<void> => {
		const session = this.#find(request);
		if (session) {
			await session.transport.handleRequest(request, response, request.body);
			return;
		}
		if (request.header(MCP_SESSION_HEADER) || !isInitializeRequest(request.body)) {
			this.#reject(response);
			return;
		}
		await this.#start(request, response);
	};

	/**
	 * Express handler of `GET` (notification stream) and `DELETE` (end of session).
	 */
	public readonly handleSession = async (request: Request, response: Response): Promise<void> => {
		const session = this.#find(request);
		if (!session) {
			this.#reject(response);
			return;
		}
		await session.transport.handleRequest(request, response);
	};

	public constructor(providers: readonly CapabilityProvider[]) {
		this.#providers = providers;
	}

	/**
	 * Closes every session (shutdown of the proxy).
	 */
	public async closeAll(): Promise<void> {
		const sessions = [...this.#sessions.values()];
		this.#sessions.clear();
		await Promise.allSettled(sessions.map(({ transport }) => transport.close()));
	}

	#find(request: Request): McpSession | undefined {
		const sessionId = request.header(MCP_SESSION_HEADER);
		return sessionId ? this.#sessions.get(sessionId) : undefined;
	}

	#reject(response: Response): void {
		response.status(HTTP_STATUS_BAD_REQUEST).json({
			jsonrpc: "2.0",
			error: { code: JSON_RPC_INVALID_REQUEST, message: "Bad Request: no valid MCP session" },
			id: null,
		});
	}

	async #start(request: Request, response: Response): Promise<void> {
		const proxy = new ProxyServer(this.#providers);
		const transport = new StreamableHTTPServerTransport({
			sessionIdGenerator: () => randomUUID(),
			onsessioninitialized: (sessionId) => {
				this.#sessions.set(sessionId, { proxy, transport });
			},
		});
		transport.onclose = () => {
			if (transport.sessionId) {
				this.#sessions.delete(transport.sessionId);
			}
			void proxy.close();
		};
		await proxy.server.connect(transport);
		await transport.handleRequest(request, response, request.body);
	}
}
