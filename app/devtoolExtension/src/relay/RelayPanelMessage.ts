import type { RelayPanelInit } from "./RelayPanelInit";
import type { RelayPanelRequest } from "./RelayPanelRequest";

/**
 * Every message the panel sends to the background service worker.
 */
export type RelayPanelMessage = RelayPanelInit | RelayPanelRequest;
