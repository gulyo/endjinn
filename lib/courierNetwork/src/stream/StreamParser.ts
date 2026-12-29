/**
 * Cuts the text of a streamed response into payloads (the JSON text of one envelope each).
 *
 * The text arrives in arbitrary chunks: a payload may be split between two of them, so the parser buffers.
 */
export interface StreamParser {
	/**
	 * Called once the stream has ended.
	 * @returns The payloads that were completed by the end of the stream.
	 */
	flush(): string[];

	/**
	 * @param chunk The next piece of the response text.
	 * @returns The payloads the chunk completed, in order.
	 */
	parse(chunk: string): string[];
}
