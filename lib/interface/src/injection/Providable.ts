import type { PUid } from "./PUid";
import type { Disposable } from "./Disposable";

/**
 * A class that can be instantiated by the dependency injection system.
 */
export interface Providable extends Disposable {
	readonly pUid: PUid;
}
