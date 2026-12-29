import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import type { ZodRawShape } from "zod";

import type { ProjectRoot } from "./ProjectRoot";

/**
 * Concept: one MCP tool of the barrel guard. A subclass names the tool, declares its input and produces a JSON-able
 * result; this class registers it and turns results and errors into MCP content.
 */
export abstract class GuardTool<Args extends { root?: string }> {
	protected abstract readonly description: string;
	protected abstract readonly input: ZodRawShape;
	protected abstract readonly name: string;

	public constructor(protected readonly projectRoot: ProjectRoot) {}

	public register(server: McpServer): void {
		server.registerTool(
			this.name,
			{ description: this.description, inputSchema: this.input },
			(args: Record<string, unknown>) => this.handle(args as Args),
		);
	}

	protected abstract run(args: Args): unknown;

	private handle(args: Args): { content: { type: "text"; text: string }[]; isError?: boolean } {
		try {
			return { content: [{ type: "text", text: JSON.stringify(this.run(args), null, 2) }] };
		} catch (error) {
			const message = error instanceof Error ? error.message : String(error);
			return { content: [{ type: "text", text: message }], isError: true };
		}
	}
}
