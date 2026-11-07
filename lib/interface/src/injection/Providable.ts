import type { PUid } from "./PUid";
import type { Disposable } from "./Disposable";
import type { SystemArgs } from "./SystemArgs";
import type { Serializable } from "../communication";

/**
 * A class that can be instantiated by the dependency injection system.
 */
export interface Providable extends Disposable, Serializable {
	/**
	 * Universal unique identifier of the instance
	 */
	readonly pUid: PUid;

	/**
	 * System manipulating tool.
	 * For example Providers or Engine
	 * @param args
	 */
	set sysArgs(args: SystemArgs);
}
