import type { DisposeHandler } from "./DisposeHandler";
import type { PUid } from "../PUid";

/**
 * An instance supporting official disposal.
 *
 * Dependency injection requires a standardized way of cleaning up. This interface shows the `[Symbol.dispose]`
 * method should be implemented if disposal was required.
 */
export interface Disposable {
	[Symbol.dispose](): void;

	/**
	 * Disposables provide a Clean-Up mechanism for other instances.
	 *
	 * E.g.: A Manager can pass a function to remove the given Disposable from itself.
	 * E.g.: A Module (Source) can destroy the subscribed Block-s on the disposal of the Module (Source).
	 */
	addDisposeHandler(handler: DisposeHandler): PUid;

	/**
	 * Removes a dispose handler from a managed item.
	 *
	 * E.g.: An item is removed from a Manager before the end of its lifecycle
	 * @param pUid
	 */
	removeDisposeHandler(pUid: PUid): void;
}
