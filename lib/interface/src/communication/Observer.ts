import type { Subscription } from "./Subscription";

export interface Observer<TPayload> {
	(payload?: TPayload): void;

	/**
	 * Receives a completion notification
	 */
	complete?(): void;

	/**
	 * Receives the sequence error
	 * @param errorValue
	 */
	error?(errorValue: object): void;

	/**
	 * Receives the next value in the sequence
	 * @param value
	 */
	next?(value: TPayload): void;

	/**
	 * Receives the subscription object when `subscribe` is called
	 * @param subscription
	 */
	start?(subscription: Subscription): void;
}
