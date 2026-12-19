import type { ModuleMarkdownChunks } from "./ModuleMarkdownChunks";
import type { ModulePrimitivePayload } from "../primitive";

/**
 * State of a streamed Markdown document. The whole state lives in the payload: Renderers keep none of it.
 */
export interface ModuleMarkdownPayload extends ModulePrimitivePayload<string> {
	/**
	 * Chunks that arrived but are not part of `primitive` yet. A Renderer commits them one by one
	 * (`ModuleMarkdown.commitChunk`), which produces the "typing" effect. Absent means empty.
	 */
	chunks?: ModuleMarkdownChunks;
	/**
	 * Stream state: `undefined` - not a stream (static text), `false` - chunks are still expected, `true` - the stream
	 * ended (chunks may still be waiting to be committed). Appending a chunk sets it to `false`, unless the same
	 * update sets it explicitly.
	 */
	complete?: boolean;
	/**
	 * Bypasses the typing and fade-in effects: chunks are committed at once and the text is displayed as plain
	 * Markdown. Set it when more than one Renderer displays the Module (their typing loops would compete).
	 */
	fadingDisabled?: boolean;
}
