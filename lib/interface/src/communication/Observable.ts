import type { Observer } from "./Observer";
import type { Subscription } from "./Subscription";
import type { DataTransferObject } from "./DataTransferObject";

/**
 * High level event.
 *
 * See also: https://github.com/tc39/proposal-observable
 */
export interface Observable<TPayload extends DataTransferObject> {
	/**
	 * Ads an observer function to the event.
	 * The returned function can be used to unsubscribe from the event.
	 * @param observer
	 */
	subscribe(observer: Observer<TPayload>): Subscription;
}
