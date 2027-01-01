import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { ProxyConfigLoader } from "@app/mcp-proxy/config";
import { RelayProviderType } from "@app/mcp-proxy/relay";
import { describe, expect, it } from "vitest";

const writeConfig = (content: unknown): string => {
	const path = join(mkdtempSync(join(tmpdir(), "mcp-proxy-")), "config.json");
	writeFileSync(path, JSON.stringify(content));
	return path;
};

describe("ProxyConfigLoader", () => {
	const loader = new ProxyConfigLoader();

	it("returns no providers without a configuration file", () => {
		expect(loader.load(undefined)).toEqual({ providers: [] });
	});

	it("keeps the provider options next to the type", () => {
		const provider = { type: RelayProviderType.MCP_SERVER, url: "http://127.0.0.1:9000/mcp", prefix: "up" };
		expect(loader.load(writeConfig({ providers: [provider] }))).toEqual({ providers: [provider] });
	});

	it("rejects a provider without a type", () => {
		const path = writeConfig({ providers: [{ url: "http://127.0.0.1:9000/mcp" }] });
		expect(() => loader.load(path)).toThrow(/Invalid proxy configuration/);
	});
});
