import type { CommandFrame } from "./CommandFrame";
import type { PathTree } from "../structure";
import { CommandType } from "../enumerable";

/**
 * Updates the content (data) of a Renderable instance.
 */
export interface CommandUpdateRenderableDto<TData = unknown> extends CommandFrame {
	/**
	 * Path of the Renderable
	 */
	path: PathTree;
	/**
	 * Payload to update the Renderable with
	 */
	payload: Partial<TData>;
	type: CommandType.UPDATE_RENDERABLE;
}
