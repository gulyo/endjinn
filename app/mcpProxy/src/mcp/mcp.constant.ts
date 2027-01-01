/**
 * Name the proxy reports to MCP clients.
 */
export const MCP_SERVER_NAME = "endjinn-mcp-proxy";

/**
 * Version the proxy reports to MCP clients.
 */
export const MCP_SERVER_VERSION = "0.1.0";

/**
 * Header carrying the MCP session id (Streamable HTTP transport).
 */
export const MCP_SESSION_HEADER = "mcp-session-id";

/**
 * HTTP status of an MCP request without a valid session.
 */
export const HTTP_STATUS_BAD_REQUEST = 400;

/**
 * JSON-RPC error code of an MCP request without a valid session.
 */
export const JSON_RPC_INVALID_REQUEST = -32_000;
