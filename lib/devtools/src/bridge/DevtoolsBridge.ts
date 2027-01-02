import type { BridgeMessagePage } from "./BridgeMessagePage";

/**
 * The page's end of the channel between an Engine and the DevTools extension.
 *
 * It only moves data: posting page messages and handing over whatever arrives. Validating incoming data is the job of
 * the consumer (`PanelRequestReader`). Disposing it stops listening.
 */
export interface DevtoolsBridge extends Disposable {
	/**
	 * Starts handing every incoming message's data to `handler`.
	 * @param handler Receives the raw, unvalidated data.
	 */
	listen(handler: (data: unknown) => void): void;

	/**
	 * Sends a message to the extension. Delivery is not guaranteed.
	 * @param message The page message.
	 */
	post(message: BridgeMessagePage): void;
}
