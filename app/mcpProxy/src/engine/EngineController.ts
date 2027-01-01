import type { MessageDto } from "@endjinn/interface";
import { logger } from "@endjinn/util";
import type { Request, Response } from "express";
import { CONTENT_TYPE_NDJSON, HTTP_STATUS_BAD_REQUEST } from "./engine.constant";
import type { EngineSessionRegistry } from "./EngineSessionRegistry";
import { EnvelopeStream } from "./EnvelopeStream";

/**
 * Handles the Messages network Couriers POST to the proxy.
 *
 * - NDJSON streaming Courier (`Accept: application/x-ndjson`): the response stays open as the Engine's envelope
 *   stream, so Commands can be pushed any time (until the Engine's next Message replaces it).
 * - Plain HTTP Courier: the response is one envelope with the Commands waiting for the Engine.
 */
export class EngineController {
	readonly #registry: EngineSessionRegistry;

	/**
	 * Express request handler: `400` for a body that is not a Message.
	 */
	public readonly handle = (request: Request, response: Response): void => {
		const message = request.body as Partial<MessageDto> | undefined;
		if (!message?.type || !message.header?.engineId) {
			logger.warn("mcpProxy: the request body is not a Message");
			response.status(HTTP_STATUS_BAD_REQUEST).json({ error: "The request body is not a Message." });
			return;
		}
		const session = this.#registry.receive(message as MessageDto);
		const streaming = request.get("Accept")?.includes(CONTENT_TYPE_NDJSON) ?? false;
		if (streaming && this.#registry.list().includes(session)) {
			session.outbox.attach(
				new EnvelopeStream(response, (stream) => {
					session.outbox.detach(stream);
				}),
			);
			return;
		}
		response.json(session.outbox.takeEnvelope());
	};

	public constructor(registry: EngineSessionRegistry) {
		this.#registry = registry;
	}
}
