import { logger } from "@endjinn/util";
import type { MessageEnvelope } from "./MessageEnvelope";

/**
 * Turns the JSON text of a response (a whole HTTP body, an SSE event, an NDJSON line) into a `MessageEnvelope`.
 *
 * Text that is not JSON or has no `commands` array is only logged and yields no envelope. The envelope is not
 * validated any further.
 */
export class MessageEnvelopeParser {
	/**
	 * @param text JSON text of an envelope.
	 * @returns The envelope, `undefined` when the text is unusable.
	 */
	public parse(text: string): MessageEnvelope | undefined {
		try {
			const body = JSON.parse(text) as Partial<MessageEnvelope> | null;
			if (Array.isArray(body?.commands)) {
				return body as MessageEnvelope;
			}
		} catch (error) {
			logger.warn("MessageEnvelopeParser: the text is not JSON", error);
			return undefined;
		}
		logger.warn("MessageEnvelopeParser: the text is not a MessageEnvelope");
		return undefined;
	}
}
