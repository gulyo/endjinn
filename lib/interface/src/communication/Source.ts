import type { Providable } from "../injection";
import type { Observable } from "./Observable";

/**
 * Observable source of information
 */
export interface Source<TPayload = unknown> extends Providable {
	/**
	 * Feed next value to the event.
	 * @param payload
	 */
	next(payload: TPayload): void;

	/**
	 * Standard observable representation of the Source
	 */
	readonly observable: Observable<TPayload>;
}
