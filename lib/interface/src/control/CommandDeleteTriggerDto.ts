import type { CommandFrame } from "./CommandFrame";
import { CommandType } from "../enumerable";
import type { PathTree } from "../structure";

/**
 * Deletes (disposes) the Trigger found at `path` in the Trigger forest of the Engine, together with its sub-tree.
 *
 * The structure follows: the Trigger leaves its parent's children or the Trigger Manager. The Modules the Trigger
 * watches are not touched.
 */
export interface CommandDeleteTriggerDto extends CommandFrame {
	/**
	 * Absolute path of the Trigger to be deleted
	 */
	path: PathTree;
	type: CommandType.DELETE_TRIGGER;
}
