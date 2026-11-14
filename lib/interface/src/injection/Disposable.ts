import type { DisposeHandler } from "./DisposeHandler";

/**
 * An instance supporting official disposal.
 *
 * Dependency injection requires a standardized way of cleaning up. This interface shows the `[Symbol.dispose]`
 * method should be implemented if disposal was required.
 */
export interface Disposable {
	[Symbol.dispose](): void;

	/**
	 * Disposables provide a CleanUp mechanism for other instances.
	 *
	 * E.g.: A Manager can pass a function to remove the given Disposable from itself.
	 * E.g.: A Module (Source) can destroy the subscribed Block-s on the disposal of the Module (Source).
	 */
	addDisposeHandler(handler: DisposeHandler): void;
}
