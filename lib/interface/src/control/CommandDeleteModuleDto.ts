import type { CommandFrame } from "./CommandFrame";
import { CommandType } from "../enumerable";
import type { PathTree } from "../structure";

/**
 * Deletes (disposes) the Module found at `path` in the Renderable forest of the Engine, together with its sub-tree.
 */
export interface CommandDeleteModuleDto extends CommandFrame {
	/**
	 * Absolute path of the Module to be deleted
	 */
	path: PathTree;
	type: CommandType.DELETE_MODULE;
}
