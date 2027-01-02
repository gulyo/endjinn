import type { RelayPanelMessageKind } from "../enumerable";

/**
 * The first message of a panel port: binds the port to the inspected tab.
 */
export interface RelayPanelInit {
	kind: RelayPanelMessageKind.INIT;
	/**
	 * `chrome.devtools.inspectedWindow.tabId`.
	 */
	tabId: number;
}
