import type { Listener } from "./Listener";
import type { SourceSubscription } from "./SourceSubsription";
import type { Providable } from "../injection";
import type { DataTransferObject } from "./DataTransferObject";

/**
 * High level event.
 */
export interface Observable<TPayload extends DataTransferObject = DataTransferObject> extends Providable {
	/**
	 * Ads an observer function to the event.
	 * The returned function can be used to unsubscribe from the event.
	 * @param observer
	 */
	subscribe(observer: Listener<TPayload>): SourceSubscription;
}
