import type { PUid } from "../../PUid";

export interface MessageHeader {
	/**
	 * Message counter to guarantee ordering and prevent lost messages
	 */
	counter: number;
	/**
	 * Default weight of a Renderer in Layouts
	 */
	defaultWeight: number;
	/**
	 * PUid of the Engine emitting the Message - works as system id or client id.
	 */
	engineId: PUid;
	/**
	 * Unique identifier of the Message
	 */
	pUid: PUid;
	/**
	 * Creation time of the Message
	 */
	timestamp: number;
}
