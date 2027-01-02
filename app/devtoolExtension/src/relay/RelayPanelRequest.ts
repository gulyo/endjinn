import type { BridgeMessagePanel } from "@endjinn/devtools";
import type { RelayPanelMessageKind } from "../enumerable";

/**
 * A panel request, forwarded by the background service worker to the content script of the inspected tab, which
 * posts it to the page as it is.
 */
export interface RelayPanelRequest {
	kind: RelayPanelMessageKind.REQUEST;
	request: BridgeMessagePanel;
}
