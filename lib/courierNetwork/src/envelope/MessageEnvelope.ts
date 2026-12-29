import type { CommandDto, PUid } from "@endjinn/interface";

/**
 * The response a network Courier receives for a transmitted Message: the Commands, wrapped with the information on the
 * result.
 */
export interface MessageEnvelope {
	/**
	 * The Commands to feed to the Engine's Instructor. Empty when the Message needs no reaction.
	 */
	commands: CommandDto[];
	/**
	 * Counter of the envelopes the answering side produced.
	 */
	counter: number;
	/**
	 * Unique identifier of the envelope.
	 */
	pUid: PUid;
	/**
	 * Creation time of the envelope.
	 */
	timestamp: number;
}
