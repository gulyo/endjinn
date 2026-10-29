/**
 * An "unsubscribe" function returned by the `subscribe` function of a Source
 */
export interface SourceSubscription {
	(): void;
}
