import type { CapabilityContext, CapabilityProvider } from "@app/mcp-proxy/mcp";
import {
	type CapabilityProviderFactory,
	CapabilityProviderRegistry,
	DuplicateProviderTypeError,
	type ProviderConfig,
	UnknownProviderTypeError,
} from "@app/mcp-proxy/provider";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/sdk/client/streamableHttp.js";
import { describe, expect, it, vi } from "vitest";
import { startProxy } from "../support";

interface PingConfig extends ProviderConfig {
	tool: string;
}

class PingFactory implements CapabilityProviderFactory<PingConfig> {
	public readonly dispose = vi.fn();
	public readonly type = "ping";

	public create({ tool }: PingConfig): CapabilityProvider {
		return {
			register: ({ server }: CapabilityContext) => {
				server.registerTool(tool, { description: "Answers pong." }, () => ({
					content: [{ type: "text", text: "pong" }],
				}));
				return { [Symbol.dispose]: this.dispose };
			},
		};
	}
}

describe("CapabilityProviderRegistry", () => {
	it("creates one provider per configuration with the factory of its type", () => {
		const registry = new CapabilityProviderRegistry().register(new PingFactory());
		expect(registry.types).toEqual(["ping"]);
		expect(
			registry.createAll([
				{ type: "ping", tool: "a" },
				{ type: "ping", tool: "b" },
			]),
		).toHaveLength(2);
	});

	it("rejects an unknown type, naming the registered ones", () => {
		const registry = new CapabilityProviderRegistry().register(new PingFactory());
		expect(() => registry.create({ type: "mcpServer" })).toThrow(UnknownProviderTypeError);
		expect(() => registry.create({ type: "mcpServer" })).toThrow(/Registered types: ping/);
	});

	it("rejects a second factory of the same type", () => {
		const registry = new CapabilityProviderRegistry().register(new PingFactory());
		expect(() => registry.register(new PingFactory())).toThrow(DuplicateProviderTypeError);
	});

	it("serves a configured provider next to the Engine tools and releases it with the session", async () => {
		const factory = new PingFactory();
		const providers = new CapabilityProviderRegistry().register(factory).createAll([{ type: "ping", tool: "ping" }]);
		const running = await startProxy(providers);
		const client = new Client({ name: "test-client", version: "0.0.0" });
		const transport = new StreamableHTTPClientTransport(new URL(`${running.baseUrl}/mcp`));
		await client.connect(transport);
		const { tools } = await client.listTools();
		expect(tools.map(({ name }) => name)).toContain("ping");
		expect(tools.map(({ name }) => name)).toContain("list_engines");
		await transport.terminateSession();
		await client.close();
		await vi.waitFor(() => {
			expect(factory.dispose).toHaveBeenCalledTimes(1);
		});
		await running.close();
	});
});
