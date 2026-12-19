import { LifeCycleEventType, type Subscription } from "@endjinn/interface";
import type { ModuleMarkdown } from "@endjinn/kit-module-essential";
import { MARKDOWN_AVERAGE_WORD_LENGTH, MARKDOWN_COMMIT_DELAY, MARKDOWN_MAX_LAG } from "./markdownStream.constant";

/**
 * Drives the "typing" of streamed Markdown: while the Module has chunks, commits them one by one on a timer.
 *
 * The only state it keeps is the timer handle and the disposed flag (a timer cannot live in a payload); what is
 * displayed and what is waiting stays in the Module. It listens to the Module's updates, and `notify` is idempotent:
 * at most one timer runs, and a chunk arriving meanwhile is simply found by the next tick. The loop never blocks -
 * every commit is its own timer task.
 *
 * With `fadingDisabled` set in the payload the pacing is skipped: all chunks are committed in one task.
 */
export class MarkdownChunkDrainer {
	#disposed = false;
	readonly #module: ModuleMarkdown;
	readonly #subscription: Subscription;
	#tick = (): void => {
		this.#timer = undefined;
		if (this.#disposed) {
			return;
		}
		this.#ticking = true;
		try {
			if (this.#module.data.fadingDisabled) {
				this.#commitAll();
			} else {
				this.#module.commitChunk();
			}
		} finally {
			this.#ticking = false;
		}
		this.notify();
	};

	#ticking = false;
	#timer?: ReturnType<typeof setTimeout>;

	public constructor(module: ModuleMarkdown) {
		this.#module = module;
		this.#subscription = module.observable.subscribe(({ type }) => {
			if (type === LifeCycleEventType.UPDATED) {
				this.notify();
			}
		});
	}

	/**
	 * Stops the loop for good.
	 */
	public dispose(): void {
		this.#disposed = true;
		this.#subscription.unsubscribe();
		clearTimeout(this.#timer);
		this.#timer = undefined;
	}

	/**
	 * Starts the loop when chunks are waiting and it is not running yet.
	 */
	public notify(): void {
		if (this.#disposed || this.#ticking || this.#timer !== undefined) {
			return;
		}
		const { chunks, fadingDisabled } = this.#module.data;
		const pending = Object.values(chunks ?? {});
		if (pending.length === 0) {
			return;
		}
		const delay = fadingDisabled ? 0 : this.#getDelay(pending.join("").length);
		this.#timer = setTimeout(this.#tick, delay);
	}

	#commitAll(): void {
		let committed: string | undefined;
		do {
			committed = this.#module.commitChunk(Infinity);
		} while (committed !== undefined);
	}

	#getDelay(pendingLength: number): number {
		const commits = Math.max(1, pendingLength / MARKDOWN_AVERAGE_WORD_LENGTH);
		return Math.min(MARKDOWN_COMMIT_DELAY, MARKDOWN_MAX_LAG / commits);
	}
}
