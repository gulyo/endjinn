import type { MessageDto, PUid } from "@endjinn/interface";
import type { BridgeSource } from "../enumerable";

/**
 * A `window` message posted by the page to the DevTools extension: one outbound Message of an Engine.
 */
export interface BridgeMessagePage {
	/**
	 * `pUid` of the Engine that transmitted the Message; absent when the Courier is not attached to an Engine.
	 */
	engine?: PUid;
	/**
	 * The transmitted Message, as the Courier received it (after its Interceptor chain).
	 */
	message: MessageDto;
	source: BridgeSource.PAGE;
}
