import type { MessageDto } from "./MessageDto";

/**
 * A function to transmit Messages
 */
export interface Transmitter {
	(message: MessageDto): void;
}
