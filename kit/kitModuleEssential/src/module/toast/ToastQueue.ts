import type { ModuleToastInput, ModuleToastItem, ModuleToastPayload } from "../../interface";

/**
 * The part of a `ModuleToast` payload the queue operations work on.
 */
export type ToastQueueState = Required<Pick<ModuleToastPayload, "queue" | "visible">>;

/**
 * An immutable view of the Toasts (`visible` and `queue`) of a `ModuleToast` payload with the operations on them.
 * Nothing is mutated: every operation returns a new `ToastQueue`, whose `state` is ready to be written back into the
 * payload.
 */
export class ToastQueue {
	readonly #state: ToastQueueState;

	public constructor({ queue = [], visible = [] }: Pick<ModuleToastPayload, "queue" | "visible"> = {}) {
		this.#state = { queue, visible };
	}

	/**
	 * Moves Toasts from the front of the queue to the end of the visible ones, until `maxVisible` is reached.
	 *
	 * @param maxVisible
	 */
	public admit(maxVisible: number): { admitted: ModuleToastItem[]; toasts: ToastQueue } {
		const room = Math.max(0, maxVisible - this.#state.visible.length);
		const admitted = this.#state.queue.slice(0, room);
		return {
			admitted,
			toasts: new ToastQueue({
				queue: this.#state.queue.slice(admitted.length),
				visible: [...this.#state.visible, ...admitted],
			}),
		};
	}

	/**
	 * Removes the Toast from both the visible ones and the queue.
	 *
	 * @param id
	 */
	public dismiss(id: string): ToastQueue {
		return new ToastQueue({
			queue: this.#state.queue.filter((item) => item.id !== id),
			visible: this.#state.visible.filter((item) => item.id !== id),
		});
	}

	/**
	 * Appends a Toast to the queue. Its `id` is `now`, raised above the latest known `id` when needed: a second Toast in
	 * the same millisecond (or a clock that went backwards) must not get a duplicate `id`.
	 *
	 * @param input
	 * @param now the current time in milliseconds
	 */
	public push(input: ModuleToastInput, now: number = Date.now()): ToastQueue {
		const latest = Math.max(0, ...[...this.#state.visible, ...this.#state.queue].map(({ id }) => Number(id)));
		const id = String(Math.max(now, latest + 1));
		return new ToastQueue({ ...this.#state, queue: [...this.#state.queue, { ...input, id }] });
	}

	public get state(): ToastQueueState {
		return this.#state;
	}
}
