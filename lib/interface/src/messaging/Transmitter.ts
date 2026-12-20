import type { MessageDto } from "./MessageDto";

/**
 * A function to transmit Messages.
 *
 * Always asynchronous, so transmitting never blocks the caller.
 */
export interface Transmitter {
	(message: MessageDto): Promise<void>;
}
