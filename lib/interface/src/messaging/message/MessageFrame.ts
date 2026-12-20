import type { MessageHeader } from "./MessageHeader";
import { MessageType } from "../../enumerable";
import type { Alias } from "../../structure";

/**
 * Common properties all Messages must carry
 */
export interface MessageFrame<TAlias extends Alias = Alias> {
	/**
	 * Additional info on what the Message is for
	 */
	action?: TAlias;
	/**
	 * Generic information on the Message and the client Engine instance
	 */
	header: MessageHeader;
	/**
	 * Type of the Message - this is the main property for filtering and categorizing Messages
	 */
	type: MessageType;
}
