import { logger } from "@endjinn/util";
import { BRIDGE_TARGET_ORIGIN } from "./bridge.constant";
import type { BridgeMessagePage } from "./BridgeMessagePage";
import type { DevtoolsBridge } from "./DevtoolsBridge";

/**
 * `DevtoolsBridge` over the page's own `window` (`postMessage` / `message` events), the channel a browser extension's
 * content script can read.
 *
 * Outside a browser (no `postMessage` / `addEventListener` on `globalThis`) it is inert. Only messages posted by the
 * same window are handed over; messages that cannot be cloned are dropped with a warning.
 */
export class DevtoolsBridgeWindow implements DevtoolsBridge {
	#listener?: (event: MessageEvent) => void;

	public listen(handler: (data: unknown) => void): void {
		if (!this.#available()) {
			return;
		}
		this.#stopListening();
		this.#listener = (event: MessageEvent) => {
			if (event.source === (globalThis as unknown as Window)) {
				handler(event.data);
			}
		};
		globalThis.addEventListener("message", this.#listener);
	}

	public post(message: BridgeMessagePage): void {
		if (!this.#available()) {
			return;
		}
		try {
			globalThis.postMessage(message, BRIDGE_TARGET_ORIGIN);
		} catch (error) {
			logger.warn("DevtoolsBridgeWindow: the Message could not be posted", error);
		}
	}

	public [Symbol.dispose](): void {
		this.#stopListening();
	}

	#available(): boolean {
		return typeof globalThis.postMessage === "function" && typeof globalThis.addEventListener === "function";
	}

	#stopListening(): void {
		if (this.#listener) {
			globalThis.removeEventListener("message", this.#listener);
			this.#listener = undefined;
		}
	}
}
