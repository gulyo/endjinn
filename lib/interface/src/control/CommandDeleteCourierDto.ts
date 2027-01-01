import type { CommandFrame } from "./CommandFrame";
import { CommandType } from "../enumerable";
import type { Alias } from "../structure";

/**
 * Deletes (disposes) the Courier registered in the Engine under `alias`, together with its Interceptors and its
 * Command subscription.
 */
export interface CommandDeleteCourierDto extends CommandFrame {
	/**
	 * Alias of the Courier to be deleted
	 */
	alias: Alias;
	type: CommandType.DELETE_COURIER;
}
