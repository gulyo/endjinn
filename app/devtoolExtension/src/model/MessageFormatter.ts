import type { MessageDto } from "@endjinn/interface";

/**
 * Derives the displayed parts of a Message for the Message log.
 */
export class MessageFormatter {
	/**
	 * @param message A Message.
	 * @returns Everything the Message carries besides its `header` and `type`.
	 */
	public payload(message: MessageDto): Record<string, unknown> {
		const { header: _header, type: _type, ...payload } = message;
		return payload;
	}

	/**
	 * @param message A Message.
	 * @returns The local time of the Message (`header.timestamp`).
	 */
	public time(message: MessageDto): string {
		return new Date(message.header.timestamp).toLocaleTimeString();
	}
}
