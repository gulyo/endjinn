import { logger } from "@endjinn/util";
import { ProxyApp } from "./ProxyApp";
import { ENGINE_ENDPOINT, MCP_ENDPOINT, PROXY_DEFAULT_HOST, PROXY_DEFAULT_PORT } from "./proxy.constant";

const host = process.env["HOST"] ?? PROXY_DEFAULT_HOST;
const port = Number(process.env["PORT"] ?? PROXY_DEFAULT_PORT);
const proxy = new ProxyApp({ host });

const server = proxy.app.listen(port, host, () => {
	const base = `http://${host}:${String(port)}`;
	logger.info(`mcpProxy: Engines POST to ${base}${ENGINE_ENDPOINT}, MCP clients connect to ${base}${MCP_ENDPOINT}`);
});

process.on("SIGINT", () => {
	void proxy.close().finally(() => {
		server.close();
	});
});
