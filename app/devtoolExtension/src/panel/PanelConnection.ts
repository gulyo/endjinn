import type { BridgeMessagePage } from "@endjinn/devtools";
import type { CommandDto, PUid } from "@endjinn/interface";
import { BridgeSource } from "@endjinn/devtools";
import { RelayPanelMessageKind } from "../enumerable";
import type { RelayPanelMessage, RelayPort } from "../relay";

/**
 * The panel's connection to the background service worker for one inspected tab.
 *
 * It opens the panel port at once and binds it to the tab (`RelayPanelInit`). When the port disconnects (the service
 * worker was stopped), it reconnects immediately, so page messages keep arriving. Incoming messages are the
 * `BridgeMessagePage`s the content script forwarded.
 */
export class PanelConnection implements Disposable {
	readonly #connect: () => RelayPort;
	#disposed = false;
	readonly #handlers: ((message: BridgeMessagePage) => void)[] = [];
	#port: RelayPort;
	readonly #tabId: number;

	/**
	 * @param connect Opens the panel port (`chrome.runtime.connect` with `RelayPortName.PANEL`).
	 * @param tabId The inspected tab (`chrome.devtools.inspectedWindow.tabId`).
	 */
	public constructor(connect: () => RelayPort, tabId: number) {
		this.#connect = connect;
		this.#tabId = tabId;
		this.#port = this.#open();
	}

	/**
	 * Registers a handler of the page messages.
	 * @param handler Receives every `BridgeMessagePage` of the inspected tab.
	 */
	public onMessage(handler: (message: BridgeMessagePage) => void): void {
		this.#handlers.push(handler);
	}

	/**
	 * Sends Commands to the Engines of the inspected tab.
	 * @param commands The Commands; the page accepts only the types in `BRIDGE_ALLOWED_COMMAND_TYPES`.
	 * @param engine `pUid` of the addressed Engine; absent: every Engine of the page.
	 */
	public request(commands: CommandDto[], engine?: PUid): void {
		this.#send({
			kind: RelayPanelMessageKind.REQUEST,
			request: { commands, engine, source: BridgeSource.PANEL },
		});
	}

	public [Symbol.dispose](): void {
		this.#disposed = true;
		this.#port.disconnect();
	}

	#open(): RelayPort {
		const port = this.#connect();
		port.onMessage.addListener((message) => {
			this.#handlers.forEach((handler) => {
				handler(message as BridgeMessagePage);
			});
		});
		port.onDisconnect.addListener(() => {
			if (!this.#disposed) {
				this.#port = this.#open();
			}
		});
		port.postMessage({ kind: RelayPanelMessageKind.INIT, tabId: this.#tabId } satisfies RelayPanelMessage);
		return port;
	}

	#send(message: RelayPanelMessage): void {
		this.#port.postMessage(message);
	}
}
