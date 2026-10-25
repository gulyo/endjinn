/**
 * An instance supporting official disposal.
 *
 * Dependency injection requires a standardized way of cleaning up. This interface shows the `[Symbol.dispose]`
 * method should be implemented if disposal was required.
 */
export interface Disposable {
	[Symbol.dispose]?(): void;
}
