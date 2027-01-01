/**
 * Content type the NDJSON streaming Courier accepts.
 */
export const CONTENT_TYPE_NDJSON = "application/x-ndjson";

/**
 * A minimal structure snapshot for `SYSTEM_STRUCTURE` test Messages.
 */
export const TEST_STRUCTURE = { pUid: "structure-engine", renderables: [], renderers: [], triggers: [] };

/**
 * Content type of a JSON request body.
 */
export const CONTENT_TYPE_JSON = "application/json";

/**
 * Header names of the requests a network Courier sends.
 */
export const HTTP_HEADER_ACCEPT = "Accept";
export const HTTP_HEADER_CONTENT_TYPE = "Content-Type";

/**
 * HTTP status the proxy answers a body that is not a Message with.
 */
export const HTTP_STATUS_BAD_REQUEST = 400;
