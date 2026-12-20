/**
 * Helps keeping track of specific types of actions.
 *
 * E.g.: This comes handy with messaging.
 *
 * The counter starts at `start` and moves by `step` on every {@link Counter.next} call. Both are integers (the step may
 * be negative for a decreasing counter).
 *
 * Iterating the counter (sync or async) is **infinite** and **consuming**: every iteration step yields the current
 * {@link Counter.value} and then advances the counter, so the loop has to be terminated by the consumer (`break`).
 */
export class Counter implements Iterable<number>, AsyncIterable<number> {
	#current: number;
	readonly #step: number;

	/**
	 * @param start The initial value. Must be an integer. Defaults to `0`.
	 * @param step The increment of each {@link Counter.next} call. Must be an integer. Defaults to `1`.
	 * @throws RangeError When `start` or `step` is not an integer.
	 */
	public constructor(start: number = 0, step: number = 1) {
		if (!Number.isInteger(start)) {
			throw new RangeError(`Counter start must be an integer, got ${String(start)}.`);
		}
		if (!Number.isInteger(step)) {
			throw new RangeError(`Counter step must be an integer, got ${String(step)}.`);
		}
		this.#current = start;
		this.#step = step;
	}

	/**
	 * Increases the counter by the step.
	 *
	 * @returns The new value.
	 */
	public next(): number {
		this.#current += this.#step;
		return this.#current;
	}

	public [Symbol.asyncIterator](): AsyncIterator<number> {
		const iterator = this[Symbol.iterator]();
		return {
			next: (): Promise<IteratorResult<number>> => Promise.resolve(iterator.next()),
		};
	}

	public *[Symbol.iterator](): Iterator<number> {
		for (;;) {
			const result = this.#current;
			this.next();
			yield result;
		}
	}

	/**
	 * The actual value of the counter.
	 */
	public get value(): number {
		return this.#current;
	}
}
