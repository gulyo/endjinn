import type { Observable } from "./Observable";

/**
 * Observable source of information
 */
export interface Source<TPayload = void> extends Observable {
	/**
	 * Feed next value to the event.
	 * @param payload
	 */
	next(payload?: TPayload): void;
}
