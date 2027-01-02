import { CommandType } from "@endjinn/interface";

/**
 * `targetOrigin` of the bridge's `postMessage` calls. The message is posted to the page's own `window` (read there by
 * the extension's content script), so it never leaves the page; `*` also works on opaque (`file://`) origins.
 */
export const BRIDGE_TARGET_ORIGIN = "*";

/**
 * The Command types the DevTools panel may send to the Engine. Everything else in a panel request is dropped.
 */
export const BRIDGE_ALLOWED_COMMAND_TYPES: ReadonlySet<CommandType> = new Set([CommandType.REQUEST_STRUCTURE]);
