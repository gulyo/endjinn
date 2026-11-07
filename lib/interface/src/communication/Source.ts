import type { Observable } from "./Observable";
import type { DataTransferObject } from "./DataTransferObject";

/**
 * Observable source of information
 */
export interface Source extends Observable {
	/**
	 * Feed next value to the event.
	 * @param payload
	 */
	next(payload: DataTransferObject): void;
}
