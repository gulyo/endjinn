import type { MessageDto } from "@endjinn/interface";
import { MESSAGE_QUEUE_CAPACITY } from "./engine.constant";

/**
 * Bounded FIFO of the Messages an Engine sent and no MCP client has read yet. Beyond the capacity the oldest Messages
 * are dropped (and counted). Readers may wait for the next Message (long polling).
 */
export class MessageQueue {
	readonly #capacity: number;
	#dropped = 0;
	readonly #items: MessageDto[] = [];
	readonly #waiters = new Set<() => void>();

	public constructor(capacity: number = MESSAGE_QUEUE_CAPACITY) {
		this.#capacity = capacity;
	}

	/**
	 * Wakes every waiting reader; they receive what is queued (possibly nothing).
	 */
	public dispose(): void {
		this.#wake();
	}

	/**
	 * Number of Messages dropped because the queue was full.
	 */
	public get dropped(): number {
		return this.#dropped;
	}

	public push(message: MessageDto): void {
		this.#items.push(message);
		if (this.#items.length > this.#capacity) {
			this.#items.shift();
			this.#dropped++;
		}
		this.#wake();
	}

	/**
	 * Number of unread Messages.
	 */
	public get size(): number {
		return this.#items.length;
	}

	/**
	 * Removes and returns the oldest Messages.
	 * @param max Most Messages to return.
	 * @param waitMs When the queue is empty, how long to wait for a Message before returning nothing.
	 */
	public async take(max: number, waitMs: number): Promise<MessageDto[]> {
		if (this.#items.length === 0 && waitMs > 0) {
			await this.#wait(waitMs);
		}
		return this.#items.splice(0, max);
	}

	#wait(waitMs: number): Promise<void> {
		return new Promise((resolve) => {
			const done = () => {
				clearTimeout(timer);
				this.#waiters.delete(done);
				resolve();
			};
			const timer = setTimeout(done, waitMs);
			this.#waiters.add(done);
		});
	}

	#wake(): void {
		[...this.#waiters].forEach((waiter) => {
			waiter();
		});
	}
}
