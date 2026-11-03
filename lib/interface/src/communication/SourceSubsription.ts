/**
 * A Subscription object for a Source
 */
export interface SourceSubscription {
	/**
	 * The unsubscribe function that ends the subscription
	 */
	unsubscribe(): void;
}
