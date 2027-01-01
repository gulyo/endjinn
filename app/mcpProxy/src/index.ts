import { logger } from "@endjinn/util";
import { CONFIG_PATH_ENV, ProxyConfigLoader } from "./config";
import { CapabilityProviderRegistry } from "./provider";
import { ProxyApp } from "./ProxyApp";
import { ENGINE_ENDPOINT, MCP_ENDPOINT, PROXY_DEFAULT_HOST, PROXY_DEFAULT_PORT } from "./proxy.constant";

const host = process.env["HOST"] ?? PROXY_DEFAULT_HOST;
const port = Number(process.env["PORT"] ?? PROXY_DEFAULT_PORT);
const config = new ProxyConfigLoader().load(process.env[CONFIG_PATH_ENV]);
const providers = new CapabilityProviderRegistry().createAll(config.providers ?? []);
const proxy = new ProxyApp({ host, providers });

const server = proxy.app.listen(port, host, () => {
	const base = `http://${host}:${String(port)}`;
	logger.info(`mcpProxy: Engines POST to ${base}${ENGINE_ENDPOINT}, MCP clients connect to ${base}${MCP_ENDPOINT}`);
	logger.info(`mcpProxy: ${String(providers.length)} extra capability provider(s) configured`);
});

process.on("SIGINT", () => {
	void proxy.close().finally(() => {
		server.close();
	});
});
