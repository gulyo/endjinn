import type { Observable } from "./Observable";
import type { DataTransferObject } from "./DataTransferObject";

/**
 * Observable source of information
 */
export interface Source<TPayload extends DataTransferObject = DataTransferObject> extends Observable<TPayload> {
	/**
	 * Feed next value to the event.
	 * @param payload
	 */
	next(payload: TPayload): void;
}
