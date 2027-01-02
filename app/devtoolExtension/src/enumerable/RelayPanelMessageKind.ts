/**
 * Kinds of the messages the panel sends to the background service worker.
 */
export enum RelayPanelMessageKind {
	/**
	 * The first message of a panel port: names the inspected tab.
	 */
	INIT = "init",
	/**
	 * A request (Commands) for the Engines of the inspected tab.
	 */
	REQUEST = "request",
}
