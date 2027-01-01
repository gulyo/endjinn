/**
 * URI template of the structure resource of an Engine.
 */
export const STRUCTURE_URI_TEMPLATE = "endjinn://engine/{engineId}/structure";

/**
 * Default and largest number of Messages `next_messages` returns at once.
 */
export const NEXT_MESSAGES_DEFAULT_MAX = 50;
export const NEXT_MESSAGES_LIMIT = 500;

/**
 * Default and longest wait (ms) of the waiting tools (`next_messages`, `get_structure`).
 */
export const WAIT_DEFAULT_MS = 5000;
export const WAIT_LIMIT_MS = 60_000;

/**
 * MIME type of the structure resource.
 */
export const MIME_TYPE_JSON = "application/json";
