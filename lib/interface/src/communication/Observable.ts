import type { Listener } from "./Listener";
import type { SourceSubscription } from "./SourceSubsription";
import type { Providable } from "../injection";

/**
 * High level event.
 */
export interface Observable<TPayload = void> extends Providable {
	/**
	 * Ads an observer function to the event.
	 * The returned function can be used to unsubscribe from the event.
	 * @param observer
	 */
	subscribe(observer: Listener<TPayload>): SourceSubscription;
}
