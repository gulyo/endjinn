import type { StreamParser } from "./StreamParser";

/**
 * Interpreter of newline-delimited JSON: every non-empty line is a payload. A last line without a terminating
 * newline is completed by the end of the stream.
 */
export class NdjsonParser implements StreamParser {
	#buffer = "";

	public flush(): string[] {
		const rest = this.#buffer.trim();
		this.#buffer = "";
		return rest === "" ? [] : [rest];
	}

	public parse(chunk: string): string[] {
		const lines = (this.#buffer + chunk).split("\n");
		this.#buffer = lines.pop() ?? "";
		return lines.map((line) => line.trim()).filter((line) => line !== "");
	}
}
