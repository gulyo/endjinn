/**
 * Reads the next NDJSON line from a stream reader and parses it. `undefined` when the stream ended.
 */
export const readLine = async (reader: ReadableStreamDefaultReader<Uint8Array>): Promise<unknown> => {
	const decoder = new TextDecoder();
	let text = "";
	for (;;) {
		const { done, value } = await reader.read();
		if (done) {
			return undefined;
		}
		text += decoder.decode(value, { stream: true });
		const end = text.indexOf("\n");
		if (end !== -1) {
			return JSON.parse(text.slice(0, end)) as unknown;
		}
	}
};
