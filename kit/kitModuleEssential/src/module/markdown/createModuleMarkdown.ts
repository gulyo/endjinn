import type { Module, ProvidableConstructor } from "@endjinn/interface";
import type { ModuleMarkdown, ModuleMarkdownPayload, ModuleMarkdownUpdate } from "../../interface";
import { MARKDOWN_COMMIT_MAX_LENGTH } from "./markdown.constant";
import { MarkdownChunkQueue } from "./MarkdownChunkQueue";

/**
 * Creates the streamed Markdown Module (implementing `ModuleMarkdown`; typed as `Module`, like the other Module
 * factories, so it registers into the Module provider) on top of the registered default `Module` (whatever state management that is).
 *
 * `update` understands the extra `chunk` property (appends to `chunks`); everything else is handed to the base class
 * unchanged. `commitChunk` moves the earliest chunk into `primitive`. Both read and write through the base class in
 * one synchronous step and keep no state of their own - the payload is the only state.
 */
export const createModuleMarkdown = (baseClass: ProvidableConstructor<Module>): ProvidableConstructor<Module> =>
	class ModuleMarkdownDefault extends baseClass implements ModuleMarkdown {
		declare public readonly dto: ModuleMarkdown["dto"];

		public commitChunk(maxLength: number = MARKDOWN_COMMIT_MAX_LENGTH): string | undefined {
			const { primitive, chunks } = this.data;
			const shifted = new MarkdownChunkQueue(chunks).shift(maxLength);
			if (!shifted) {
				return undefined;
			}
			super.update({ primitive: primitive + shifted.part, chunks: shifted.chunks });
			return shifted.part;
		}

		public override get data(): ModuleMarkdownPayload {
			return super.data as ModuleMarkdownPayload;
		}

		public override update(content: ModuleMarkdownUpdate): void {
			const { chunk, ...rest } = content;
			if (chunk === undefined) {
				super.update(rest);
				return;
			}
			super.update({ complete: false, ...rest, chunks: new MarkdownChunkQueue(this.data.chunks).push(chunk) });
		}
	};
