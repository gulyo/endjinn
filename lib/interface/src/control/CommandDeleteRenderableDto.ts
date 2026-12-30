import type { CommandFrame } from "./CommandFrame";
import { CommandType } from "../enumerable";
import type { PathTree } from "../structure";

/**
 * Deletes (disposes) the Renderable (Module or Block) found at `path` in the Renderable forest of the Engine, together with its sub-tree.
 */
export interface CommandDeleteRenderableDto extends CommandFrame {
	/**
	 * Absolute path of the Renderable to be deleted
	 */
	path: PathTree;
	type: CommandType.DELETE_RENDERABLE;
}
