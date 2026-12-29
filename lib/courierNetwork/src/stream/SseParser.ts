import type { StreamParser } from "./StreamParser";

/**
 * Interpreter of the Server-Sent Events protocol (the `text/event-stream` framing of the WHATWG HTML standard).
 *
 * Lines end with `\n`, `\r\n` or `\r`; an empty line completes an event; the `data` lines of an event are joined with
 * `\n` and make its payload. Comment lines and the `event`, `id` and `retry` fields are ignored: the payload alone
 * carries what a Courier needs. An event left incomplete by the end of the stream is discarded, as the standard says.
 */
export class SseParser implements StreamParser {
	#buffer = "";
	#data: string[] = [];

	public flush(): string[] {
		this.#buffer = "";
		this.#data = [];
		return [];
	}

	public parse(chunk: string): string[] {
		this.#buffer += chunk;
		let tail = "";
		if (this.#buffer.endsWith("\r")) {
			tail = "\r";
			this.#buffer = this.#buffer.slice(0, -1);
		}
		const lines = this.#buffer.split(/\r\n|\n|\r/);
		this.#buffer = (lines.pop() ?? "") + tail;
		const payloads: string[] = [];
		lines.forEach((line) => {
			const payload = this.#interpret(line);
			if (payload !== undefined) {
				payloads.push(payload);
			}
		});
		return payloads;
	}

	#interpret(line: string): string | undefined {
		if (line === "") {
			const payload = this.#data.length > 0 ? this.#data.join("\n") : undefined;
			this.#data = [];
			return payload;
		}
		const colon = line.indexOf(":");
		if (colon === 0) {
			return undefined;
		}
		const field = colon === -1 ? line : line.slice(0, colon);
		if (field === "data") {
			const value = colon === -1 ? "" : line.slice(colon + 1);
			this.#data.push(value.startsWith(" ") ? value.slice(1) : value);
		}
		return undefined;
	}
}
