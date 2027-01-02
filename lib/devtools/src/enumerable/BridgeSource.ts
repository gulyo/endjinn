/**
 * Marks which side of the page ↔ DevTools extension bridge posted a `window` message, so both sides can tell their
 * messages apart from every other `postMessage` traffic of the page.
 */
export enum BridgeSource {
	/**
	 * Posted by the page (`CourierDevtools`), read by the extension's content script.
	 */
	PAGE = "endjinn-devtools-page",
	/**
	 * Posted by the extension's content script on behalf of the DevTools panel, read by `CourierDevtools`.
	 */
	PANEL = "endjinn-devtools-panel",
}
