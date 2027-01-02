import { BRIDGE_TARGET_ORIGIN, BridgeSource } from "@endjinn/devtools";
import type { RelayPort } from "../relay";

/**
 * Connects the page (`CourierDevtools`, over `window` messages) with the background service worker; it runs in the
 * content script of every tab.
 *
 * - Page → extension: `window` messages of the same window marked `BridgeSource.PAGE` go to the content port, which
 *   is opened on the first such message only, so pages without an EnDjinn DevTools Courier never wake the service
 *   worker. A disconnected port (e.g. a restarted service worker) is reopened on the next message.
 * - Extension → page: `receive` posts panel requests (`BridgeSource.PANEL`) to the page's `window`.
 */
export class ContentRelay implements Disposable {
	readonly #connect: () => RelayPort;
	#listener?: (event: MessageEvent) => void;
	#port?: RelayPort;

	/**
	 * @param connect Opens the content port (`chrome.runtime.connect` with `RelayPortName.CONTENT`).
	 */
	public constructor(connect: () => RelayPort) {
		this.#connect = connect;
	}

	/**
	 * Posts a panel request to the page; anything else is ignored.
	 * @param message A message from the background service worker (`chrome.runtime.onMessage`).
	 */
	public receive(message: unknown): void {
		if (this.#isMarked(message, BridgeSource.PANEL)) {
			globalThis.postMessage(message, BRIDGE_TARGET_ORIGIN);
		}
	}

	/**
	 * Starts listening to the page's `window` messages.
	 */
	public start(): void {
		this[Symbol.dispose]();
		this.#listener = (event: MessageEvent) => {
			if (event.source === (globalThis as unknown as Window) && this.#isMarked(event.data, BridgeSource.PAGE)) {
				this.#forward(event.data);
			}
		};
		globalThis.addEventListener("message", this.#listener);
	}

	public [Symbol.dispose](): void {
		if (this.#listener) {
			globalThis.removeEventListener("message", this.#listener);
			this.#listener = undefined;
		}
		this.#port?.disconnect();
		this.#port = undefined;
	}

	#forward(data: unknown): void {
		try {
			this.#openPort().postMessage(data);
		} catch {
			this.#port = undefined;
			this.#openPort().postMessage(data);
		}
	}

	#isMarked(data: unknown, source: BridgeSource): boolean {
		return typeof data === "object" && data !== null && (data as { source?: unknown }).source === source;
	}

	#openPort(): RelayPort {
		if (!this.#port) {
			const port = this.#connect();
			port.onDisconnect.addListener(() => {
				if (this.#port === port) {
					this.#port = undefined;
				}
			});
			this.#port = port;
		}
		return this.#port;
	}
}
