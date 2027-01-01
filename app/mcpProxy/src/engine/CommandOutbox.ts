import type { MessageEnvelope } from "@endjinn/courier-network";
import type { CommandDto } from "@endjinn/interface";
import { CommandDelivery } from "./CommandDelivery";
import { EnvelopeFactory } from "./EnvelopeFactory";
import type { EnvelopeStream } from "./EnvelopeStream";

/**
 * The way back to one Engine. With an open envelope stream (NDJSON streaming Courier) Commands are written at once;
 * without one they wait and travel in the response of the Engine's next Message.
 *
 * Only the stream of the latest Message is kept open: attaching a new one ends the previous stream.
 */
export class CommandOutbox {
	readonly #envelopes = new EnvelopeFactory();
	#pending: CommandDto[] = [];
	#stream?: EnvelopeStream;

	/**
	 * Makes `stream` the way back, ending the previous one, and writes the pending Commands into it.
	 */
	public attach(stream: EnvelopeStream): void {
		this.#stream?.end();
		this.#stream = stream;
		if (this.#pending.length > 0) {
			stream.write(this.#envelopes.create(this.#pending.splice(0)));
		}
	}

	public get connected(): boolean {
		return this.#stream?.open ?? false;
	}

	/**
	 * Forgets `stream` if it is the current one (called when a stream closes).
	 */
	public detach(stream: EnvelopeStream): void {
		if (this.#stream === stream) {
			this.#stream = undefined;
		}
	}

	public dispose(): void {
		this.#stream?.end();
		this.#stream = undefined;
		this.#pending = [];
	}

	public send(commands: CommandDto[]): CommandDelivery {
		if (this.#stream?.write(this.#envelopes.create(commands))) {
			return CommandDelivery.STREAMED;
		}
		this.#pending.push(...commands);
		return CommandDelivery.QUEUED;
	}

	/**
	 * Removes the pending Commands and wraps them into an envelope (the response of a plain HTTP Courier).
	 */
	public takeEnvelope(): MessageEnvelope {
		return this.#envelopes.create(this.#pending.splice(0));
	}
}
