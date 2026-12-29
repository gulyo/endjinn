import { logger } from "@endjinn/util";
import { MessageEnvelopeParser, type MessageEnvelope } from "../envelope";
import { HTTP_STATUS_NO_CONTENT } from "../network.constant";

/**
 * Unwraps the `MessageEnvelope` of an HTTP response: a `2xx` response whose body is the JSON of the envelope.
 *
 * Anything else (error status, empty or malformed body) is only logged and yields no envelope.
 */
export class CommandUnwrapper {
	readonly #parser = new MessageEnvelopeParser();

	/**
	 * @param response The response of a transmission.
	 * @returns The envelope in the body, `undefined` when there is none or the response is unusable.
	 */
	public async unwrap(response: Response): Promise<MessageEnvelope | undefined> {
		if (!response.ok) {
			logger.warn(`CourierHttp: ${response.url} answered ${String(response.status)}`);
			return undefined;
		}
		if (response.status === HTTP_STATUS_NO_CONTENT) {
			return undefined;
		}
		return this.#parser.parse(await response.text());
	}
}
