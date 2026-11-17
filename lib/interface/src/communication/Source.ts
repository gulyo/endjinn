import type { Observable } from "./Observable";
import type { DataTransferObject } from "./DataTransferObject";
import type { Providable } from "../injection";

/**
 * Observable source of information
 */
export interface Source<TPayload extends DataTransferObject = DataTransferObject> extends Providable {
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
