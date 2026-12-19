import type { Module } from "@endjinn/interface";
import type { ModuleMarkdownPayload } from "./ModuleMarkdownPayload";
import type { ModuleMarkdownUpdate } from "./ModuleMarkdownUpdate";

/**
 * A Module holding streamed Markdown. Chunks are appended with `update({ chunk })` and committed to `primitive`
 * one by one by a Renderer through `commitChunk`; both operations run synchronously on the current state, so they
 * cannot lose each other's changes.
 */
export interface ModuleMarkdown extends Module<ModuleMarkdownPayload> {
	/**
	 * Moves the earliest chunk (or, for a chunk longer than `maxLength`, its first word) from `chunks` to the end of
	 * `primitive`.
	 *
	 * @param maxLength chunks up to this length are committed whole; pass `Infinity` to always commit whole chunks
	 * @returns the committed text, or `undefined` when there was no chunk
	 */
	commitChunk(maxLength?: number): string | undefined;

	readonly dto: Module<ModuleMarkdownPayload>["dto"];

	update(content: ModuleMarkdownUpdate): void;
}
