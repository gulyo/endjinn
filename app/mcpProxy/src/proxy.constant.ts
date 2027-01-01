/**
 * Port the proxy listens on when the `PORT` environment variable is not set.
 */
export const PROXY_DEFAULT_PORT = 3100;

/**
 * Host the proxy binds to when the `HOST` environment variable is not set. Local only by default.
 */
export const PROXY_DEFAULT_HOST = "127.0.0.1";

/**
 * Hosts that get DNS rebinding protection (Host header validation) on the MCP endpoint.
 */
export const LOCAL_HOSTS: readonly string[] = ["127.0.0.1", "localhost", "::1"];

/**
 * Path network Couriers POST their Messages to.
 */
export const ENGINE_ENDPOINT = "/engine";

/**
 * Path of the MCP endpoint (Streamable HTTP).
 */
export const MCP_ENDPOINT = "/mcp";

/**
 * Largest request body (a JSON Message, possibly carrying a structure) the Engine endpoint accepts.
 */
export const ENGINE_BODY_LIMIT = "10mb";

/**
 * Largest MCP request body.
 */
export const MCP_BODY_LIMIT = "4mb";
