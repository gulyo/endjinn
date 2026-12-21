import type { Transmitter } from "./Transmitter";
import type { MessageDto } from "./MessageDto";
import type { Source } from "../communication";
import type { Providable } from "../injection";

/**
 * The logic lives outside the Engine, a Courier transmits Messages from the Engine to the logic.
 */
export interface Courier extends Source<MessageDto> {
	readonly dto: Providable["dto"];

	/**
	 * Transmits a Message over the channel the Courier implements.
	 * Transmission is not guaranteed by design - a Courier may decide dropping specific Messages.
	 *
	 * The Courier concept is similar to Processors.
	 * Multiple Couriers can be registered to the Engine.
	 * Couriers may filter messages.
	 * The point in having multiple Couriers is different Messages might need to reach different logics.
	 *
	 * E.g.: Debugging should log all Messages
	 */
	readonly transmit: Transmitter;
}
