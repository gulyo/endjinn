import type { AddressInfo } from "node:net";
import { ProxyApp } from "@app/mcp-proxy";
import type { CapabilityProvider } from "@app/mcp-proxy/mcp";

/**
 * Starts a `ProxyApp` on a free local port, serving the extra `providers`. `close()` ends the sessions and stops the
 * server.
 */
export const startProxy = async (providers: CapabilityProvider[] = []) => {
	const proxy = new ProxyApp({ providers });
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
