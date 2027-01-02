/**
 * The part of a `chrome.runtime.Port` the relay classes use. Keeping it narrow decouples them from the `chrome`
 * globals, so they can be tested with plain fakes; `chrome.runtime.Port` satisfies it.
 */
export interface RelayPort {
	disconnect(): void;
	readonly name: string;
	readonly onDisconnect: { addListener(callback: (port: RelayPort) => void): void };
	readonly onMessage: { addListener(callback: (message: unknown, port: RelayPort) => void): void };
	postMessage(message: unknown): void;
	/**
	 * Set on ports the background service worker receives: the tab of a content script's port.
	 */
	readonly sender?: { tab?: { id?: number } };
}
