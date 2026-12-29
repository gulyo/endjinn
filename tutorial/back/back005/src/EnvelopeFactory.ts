import type { MessageEnvelope } from "@endjinn/courier-network";
import type { CommandDto } from "@endjinn/interface";
import { Counter, generatePUid } from "@endjinn/util";

/**
 * Wraps Commands into the `MessageEnvelope` the HTTP Courier expects as the response of a Message. It numbers the
 * envelopes it produces.
 */
export class EnvelopeFactory {
	readonly #counter = new Counter();

	/**
	 * @param commands The Commands the Engine of the sender should execute. Empty by default: no reaction needed.
	 */
	public create(commands: CommandDto[] = []): MessageEnvelope {
		return {
			commands,
			counter: this.#counter.next(),
			pUid: generatePUid(),
			timestamp: Date.now(),
		};
	}
}
