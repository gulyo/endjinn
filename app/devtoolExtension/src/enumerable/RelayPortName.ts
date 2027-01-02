/**
 * Names of the `chrome.runtime` ports the extension parts open towards the background service worker, which tell
 * the service worker which side a port belongs to.
 */
export enum RelayPortName {
	/**
	 * Opened by the content script of an inspected tab.
	 */
	CONTENT = "endjinn-devtools-content",
	/**
	 * Opened by the EnDjinn DevTools panel.
	 */
	PANEL = "endjinn-devtools-panel",
}
