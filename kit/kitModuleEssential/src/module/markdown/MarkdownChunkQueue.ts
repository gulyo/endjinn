import type { ModuleMarkdownChunks } from "../../interface";

const WORD_PATTERN = /^\s*\S+\s*/u;

/**
 * An immutable view of the `chunks` of a `ModuleMarkdown` payload with the queue operations on it. Nothing is
 * mutated: `push` and `shift` return the new chunks, ready to be written back into the payload.
 */
export class MarkdownChunkQueue {
	readonly #chunks: ModuleMarkdownChunks;

	public constructor(chunks: ModuleMarkdownChunks = {}) {
		this.#chunks = chunks;
	}

	/**
	 * Keys in order of arrival (ascending numeric order).
	 */
	public keys(): string[] {
		return Object.keys(this.#chunks).sort((a, b) => Number(a) - Number(b));
	}

	/**
	 * Appends a chunk. The key is `now`, raised above the latest waiting key when needed: a second chunk in the same
	 * millisecond (or a clock that went backwards) must not overwrite or overtake an earlier chunk.
	 *
	 * @param text the chunk to append
	 * @param now the current time in milliseconds
	 * @returns the new chunks
	 */
	public push(text: string, now: number = Date.now()): ModuleMarkdownChunks {
		const latest = this.keys().at(-1);
		const key = latest === undefined ? now : Math.max(now, Number(latest) + 1);
		return { ...this.#chunks, [key]: text };
	}

	/**
	 * Takes the next piece of text from the earliest chunk: the whole chunk when it is at most `maxLength` long,
	 * otherwise its first word (with the surrounding white space). The rest of a split chunk keeps its key and so its
	 * place in the queue.
	 *
	 * @param maxLength
	 * @returns the piece and the remaining chunks, or `undefined` when no chunk is waiting
	 */
	public shift(maxLength: number): { part: string; chunks: ModuleMarkdownChunks } | undefined {
		const key = this.keys().at(0);
		if (key === undefined) {
			return undefined;
		}
		const text = this.#chunks[key] ?? "";
		const part = text.length <= maxLength ? text : (WORD_PATTERN.exec(text)?.[0] ?? text);
		const rest = text.slice(part.length);
		const others = Object.fromEntries(Object.entries(this.#chunks).filter(([otherKey]) => otherKey !== key));
		return { part, chunks: rest === "" ? others : { ...others, [key]: rest } };
	}
}
