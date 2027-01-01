import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import type { ZodRawShape } from "zod";
import type { EngineSessionRegistry } from "../engine";

/**
 * Concept: one MCP tool working on the Engine sessions. A subclass names the tool, declares its input and produces a
 * JSON-able result; this class registers it and turns results and errors into MCP content.
 */
export abstract class EngineTool<TArgs extends object> {
	protected abstract readonly description: string;
	protected abstract readonly input: ZodRawShape;
	protected abstract readonly name: string;
	protected readonly registry: EngineSessionRegistry;

	public constructor(registry: EngineSessionRegistry) {
		this.registry = registry;
	}

	public register(server: McpServer): void {
		server.registerTool(
			this.name,
			{ description: this.description, inputSchema: this.input },
			(args: Record<string, unknown>) => this.#handle(args as TArgs),
		);
	}

	protected abstract run(args: TArgs): Promise<unknown>;

	async #handle(args: TArgs): Promise<{ content: { type: "text"; text: string }[]; isError?: boolean }> {
		try {
			return { content: [{ type: "text", text: JSON.stringify(await this.run(args), null, 2) }] };
		} catch (error) {
			const message = error instanceof Error ? error.message : String(error);
			return { content: [{ type: "text", text: message }], isError: true };
		}
	}
}
