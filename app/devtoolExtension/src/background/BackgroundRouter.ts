import { RelayPanelMessageKind, RelayPortName } from "../enumerable";
import type { RelayPanelMessage, RelayPort } from "../relay";

/**
 * Routes messages between the content scripts of inspected tabs and the EnDjinn DevTools panels inspecting them; it
 * runs in the background service worker.
 *
 * - Content port (`RelayPortName.CONTENT`, bound to `sender.tab.id`): every message goes to each panel of that tab.
 * - Panel port (`RelayPortName.PANEL`): the first message (`RelayPanelInit`) binds it to a tab; its requests go to
 *   that tab's content script through `sendToTab`, so they arrive even before the page opened a content port.
 *
 * Messages of tabs without a panel are dropped. The maps only hold live ports (unserializable mechanics); a restarted
 * service worker starts empty and the ports reconnect.
 */
export class BackgroundRouter {
	readonly #connectors: ReadonlyMap<string, (port: RelayPort) => void> = new Map([
		[
			RelayPortName.CONTENT,
			(port: RelayPort) => {
				this.#connectContent(port);
			},
		],
		[
			RelayPortName.PANEL,
			(port: RelayPort) => {
				this.#connectPanel(port);
			},
		],
	]);
	readonly #panels = new Map<number, Set<RelayPort>>();
	readonly #sendToTab: (tabId: number, message: unknown) => void;

	/**
	 * @param sendToTab Sends a message to the content script of a tab (`chrome.tabs.sendMessage`).
	 */
	public constructor(sendToTab: (tabId: number, message: unknown) => void) {
		this.#sendToTab = sendToTab;
	}

	/**
	 * Takes over a newly connected port; ports with an unknown name are ignored.
	 * @param port The port (`chrome.runtime.onConnect`).
	 */
	public connect(port: RelayPort): void {
		this.#connectors.get(port.name)?.(port);
	}

	#connectContent(port: RelayPort): void {
		const tabId = port.sender?.tab?.id;
		if (tabId === undefined) {
			return;
		}
		port.onMessage.addListener((message) => {
			this.#panels.get(tabId)?.forEach((panel) => {
				panel.postMessage(message);
			});
		});
	}

	#connectPanel(port: RelayPort): void {
		let tabId: number | undefined;
		port.onMessage.addListener((message) => {
			const panelMessage = message as RelayPanelMessage;
			if (panelMessage.kind === RelayPanelMessageKind.INIT) {
				tabId = panelMessage.tabId;
				this.#panelsOf(tabId).add(port);
			} else if (tabId !== undefined) {
				this.#sendToTab(tabId, panelMessage.request);
			}
		});
		port.onDisconnect.addListener(() => {
			if (tabId !== undefined) {
				this.#removePanel(tabId, port);
			}
		});
	}

	#panelsOf(tabId: number): Set<RelayPort> {
		let panels = this.#panels.get(tabId);
		if (!panels) {
			panels = new Set();
			this.#panels.set(tabId, panels);
		}
		return panels;
	}

	#removePanel(tabId: number, port: RelayPort): void {
		const panels = this.#panels.get(tabId);
		panels?.delete(port);
		if (panels?.size === 0) {
			this.#panels.delete(tabId);
		}
	}
}
