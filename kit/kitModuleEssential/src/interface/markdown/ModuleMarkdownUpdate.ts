import type { ModuleMarkdownPayload } from "./ModuleMarkdownPayload";

/**
 * Content accepted by `ModuleMarkdown.update` (and so by `UPDATE_RENDERABLE` Commands): any part of the payload, plus
 * the write-only `chunk`.
 */
export interface ModuleMarkdownUpdate extends Partial<ModuleMarkdownPayload> {
	/**
	 * Text to append to the stream. The Module stores it in `chunks`, it does not touch `primitive`.
	 */
	chunk?: string;
}
