import { LifeCycleEventType, type Subscription } from "@endjinn/interface";
import type { ModuleToast } from "@endjinn/kit-module-essential";
import { TOAST_DEFAULT_TIMEOUT } from "./toast.constant";

/**
 * Drives the Toasts of a `ModuleToast`: admits waiting Toasts as room frees up and removes every Toast when its time
 * is up.
 *
 * The only state it keeps are the timer handles and the disposed flag (timers cannot live in a payload); what is
 * visible and what is waiting stays in the Module. It listens to the Module's updates and `notify` is idempotent, so
 * the two processes - Toasts arriving and Toasts expiring - run independently of each other: an arriving Toast is
 * admitted at once when there is room, an expiring Toast frees the room for the next waiting one.
 *
 * The timer of a Toast starts when the Toast becomes visible. Toasts with `noTimeout` never get a timer.
 */
export class ToastScheduler {
	#busy = false;
	#disposed = false;
	readonly #module: ModuleToast;
	readonly #subscription: Subscription;
	readonly #timers = new Map<string, ReturnType<typeof setTimeout>>();

	public constructor(module: ModuleToast) {
		this.#module = module;
		this.#subscription = module.observable.subscribe(({ type }) => {
			if (type === LifeCycleEventType.UPDATED) {
				this.notify();
			}
		});
	}

	/**
	 * Stops the timers and the subscription for good.
	 */
	public dispose(): void {
		this.#disposed = true;
		this.#subscription.unsubscribe();
		this.#timers.forEach((timer) => {
			clearTimeout(timer);
		});
		this.#timers.clear();
	}

	/**
	 * Admits the waiting Toasts that fit and brings the timers in line with the visible ones. Updates the Module caused
	 * by the call itself are not handled recursively.
	 */
	public notify(): void {
		if (this.#disposed || this.#busy) {
			return;
		}
		this.#busy = true;
		try {
			this.#module.admit();
			this.#syncTimers();
		} finally {
			this.#busy = false;
		}
	}

	#expire(id: string): void {
		this.#timers.delete(id);
		if (!this.#disposed) {
			this.#module.update({ dismiss: id });
		}
	}

	#syncTimers(): void {
		const { visible = [], defaultTimeout = TOAST_DEFAULT_TIMEOUT } = this.#module.data;
		const ids = new Set(visible.map(({ id }) => id));
		this.#timers.forEach((timer, id) => {
			if (!ids.has(id)) {
				clearTimeout(timer);
				this.#timers.delete(id);
			}
		});
		visible.forEach(({ id, noTimeout, timeout }) => {
			if (!noTimeout && !this.#timers.has(id)) {
				this.#timers.set(
					id,
					setTimeout(() => {
						this.#expire(id);
					}, timeout ?? defaultTimeout),
				);
			}
		});
	}
}
