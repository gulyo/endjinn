import type { CommandFrame } from "./CommandFrame";
import { CommandType } from "../enumerable";
import type { PathTree } from "../structure";

/**
 * Deletes (disposes) the Renderer found at `path` in the Renderer forest of the Engine, together with its sub-tree.
 *
 * The structure follows: the Renderer leaves its parent's children, and a Layout's Area drops its entry.
 * The Modules the Renderer watches are not touched.
 */
export interface CommandDeleteRendererDto extends CommandFrame {
	/**
	 * Absolute path of the Renderer to be deleted
	 */
	path: PathTree;
	type: CommandType.DELETE_RENDERER;
}
