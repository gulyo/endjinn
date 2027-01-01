import type { AddressInfo } from "node:net";
import { ProxyApp } from "@app/mcp-proxy";

/**
 * Starts a `ProxyApp` on a free local port. `close()` ends the sessions and stops the server.
 */
export const startProxy = async () => {
	const proxy = new ProxyApp();
	const server = await new Promise<ReturnType<typeof proxy.app.listen>>((resolve) => {
		const listening = proxy.app.listen(0, "127.0.0.1", () => {
			resolve(listening);
		});
	});
	const { port } = server.address() as AddressInfo;
	return {
		baseUrl: `http://127.0.0.1:${String(port)}`,
		proxy,
		close: async () => {
			await proxy.close();
			server.closeAllConnections();
			await new Promise((resolve) => server.close(resolve));
		},
	};
};
