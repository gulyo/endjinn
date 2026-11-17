/**
 * Unsubscribe function that ends the subscription
 */
export interface Subscription {
	/**
	 * A boolean value indicating whether the subscription is closed
	 */
	get closed(): boolean;

	/**
	 * Cancels the subscription
	 */
	unsubscribe: () => void;
}
