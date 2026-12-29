import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";

import { CheckBarrelsTool } from "./CheckBarrelsTool";
import { CheckSingleExportTool } from "./CheckSingleExportTool";
import { FixBarrelsTool } from "./FixBarrelsTool";
import { ProjectRoot } from "./ProjectRoot";

/**
 * The barrel-guard MCP server: registers its tools and serves them over stdio.
 */
export class BarrelGuardServer {
	private readonly server = new McpServer({ name: "barrel-guard", version: "0.1.0" });

	public constructor(projectRoot: ProjectRoot = new ProjectRoot()) {
		new CheckBarrelsTool(projectRoot).register(this.server);
		new FixBarrelsTool(projectRoot).register(this.server);
		new CheckSingleExportTool(projectRoot).register(this.server);
	}

	public async start(): Promise<void> {
		await this.server.connect(new StdioServerTransport());
	}
}
