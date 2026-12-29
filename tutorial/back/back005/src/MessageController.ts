import type { MessageDto } from "@endjinn/interface";
import { logger } from "@endjinn/util";
import type { Request, Response } from "express";
import { HTTP_STATUS_BAD_REQUEST } from "./back.constant";
import { IconifyImageSearch } from "./IconifyImageSearch";
import { SvgTileImageSearch } from "./SvgTileImageSearch";
import { TopUpImageSearch } from "./TopUpImageSearch";
import { Reducer } from "./Reducer";
import { EnvelopeFactory } from "./EnvelopeFactory";

/**
 * Handles the Messages the HTTP Courier of step 005 POSTs: logs them and answers with an envelope carrying the Commands
 * the `Reducer` makes of them.
 */
export class MessageController {
	readonly #envelopes = new EnvelopeFactory();
	readonly #reducer = new Reducer(new TopUpImageSearch(new IconifyImageSearch(), new SvgTileImageSearch()));

	/**
	 * Express request handler: `400` for a body that is not a Message, otherwise `200` with a `MessageEnvelope`.
	 * @param request
	 * @param response
	 */
	public readonly handle = async (request: Request, response: Response): Promise<void> => {
		const message = request.body as Partial<MessageDto> | undefined;
		if (!message?.header || !message.type) {
			logger.warn("back005: the request body is not a Message");
			response.status(HTTP_STATUS_BAD_REQUEST).json({ error: "The request body is not a Message." });
			return;
		}
		logger.info(`back005: ${message.type} Message #${String(message.header.counter)}`);
		response.json(this.#envelopes.create(await this.#reducer.reduce(message as MessageDto)));
	};
}
