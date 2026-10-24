/**
 * An instance supporting official disposal.
 *
 * Dependency injection requires a standardized way of cleaning up. This interface ensures the `[Symbol.dispose]`
 * method exists on the instance.
 */
export interface Disposable {
	[Symbol.dispose](): void;
}
