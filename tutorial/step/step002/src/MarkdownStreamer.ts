import { type Engine, type CommandUpdateRenderableDto, CommandType, type PathTree } from "@endjinn/interface";
import { commandHeader } from "@endjinn/util";
import type { ModuleMarkdownUpdate } from "@endjinn/kit-module-essential";
import { STREAM_CHUNK_SIZES, STREAM_INTERVAL } from "./streamChunkSizes.constant";

/**
 * Plays a Markdown text into a `ModuleMarkdown` as a stream, the way an SSE response arrives: the text is cut into
 * chunks, and every `STREAM_INTERVAL` ms one chunk is sent with an `UPDATE_RENDERABLE` Command (`{ chunk }`). The last
 * Command is `{ complete: true }`. The streamer holds only its progress - the text itself ends up in the Module.
 */
export class MarkdownStreamer {
	#count = 0;
	readonly #engine: Engine;
	readonly #path: PathTree;
	#position = 0;
	#send = (): void => {
		const size = STREAM_CHUNK_SIZES[this.#count % STREAM_CHUNK_SIZES.length] ?? 1;
		const chunk = this.#source.slice(this.#position, this.#position + size);
		this.#position += size;
		this.#count++;
		const finished = this.#position >= this.#source.length;
		this.#engine.instruct([
			{
				...commandHeader(),
				type: CommandType.UPDATE_RENDERABLE,
				path: this.#path,
				payload: finished ? { chunk, complete: true } : { chunk },
			} satisfies CommandUpdateRenderableDto<ModuleMarkdownUpdate>,
		]);
		this.#timer = finished ? undefined : setTimeout(this.#send, STREAM_INTERVAL);
	};
	readonly #source: string;

	#timer?: ReturnType<typeof setTimeout>;

	public constructor({ engine, path, source }: { engine: Engine; path: PathTree; source: string }) {
		this.#engine = engine;
		this.#path = path;
		this.#source = source;
	}

	public start(): void {
		this.#timer = setTimeout(this.#send, STREAM_INTERVAL);
	}

	public stop(): void {
		clearTimeout(this.#timer);
		this.#timer = undefined;
	}
}
