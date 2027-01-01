import type { MessageEnvelope } from "@endjinn/courier-network";
import type { Response } from "express";
import { CONTENT_TYPE_NDJSON, HTTP_STATUS_OK } from "./engine.constant";

/**
 * An open NDJSON response to a Message of a streaming Courier: every written `MessageEnvelope` is one line, which the
 * Courier reads and feeds to its Engine. The stream stays open until `end()` or until the Courier closes it.
 */
export class EnvelopeStream {
	#open = true;
	readonly #response: Response;

	/**
	 * Sends the stream headers right away.
	 * @param response The Express response of the Message request.
	 * @param onClose Called once the stream is closed, by either side.
	 */
	public constructor(response: Response, onClose: (stream: EnvelopeStream) => void) {
		this.#response = response;
		response.status(HTTP_STATUS_OK);
		response.setHeader("Content-Type", CONTENT_TYPE_NDJSON);
		response.setHeader("Cache-Control", "no-cache");
		response.flushHeaders();
		response.on("close", () => {
			this.#open = false;
			onClose(this);
		});
	}

	public end(): void {
		if (this.#open) {
			this.#open = false;
			this.#response.end();
		}
	}

	public get open(): boolean {
		return this.#open;
	}

	/**
	 * @returns `false` when the stream is already closed (nothing was written).
	 */
	public write(envelope: MessageEnvelope): boolean {
		if (!this.#open) {
			return false;
		}
		this.#response.write(`${JSON.stringify(envelope)}\n`);
		return true;
	}
}
