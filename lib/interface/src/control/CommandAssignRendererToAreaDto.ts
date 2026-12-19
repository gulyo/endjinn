import type { CommandFrame } from "./CommandFrame";
import type { LocationRendererOutput } from "../render";
import { CommandType } from "../enumerable";
import type { Alias, PathTree } from "../structure";

/**
 * Assigns a Renderer to an Area (and / or sets its weight) of its parent Layout.
 *
 * The parent Layout is the Renderer at `path` without its last element, the Alias the Layout knows
 * the Renderer by is the last element of `path`.
 *
 * `ProcessorCreateRenderer` issues this Command automatically when a created child Renderer of a Layout
 * specifies an `area` or a `weight`.
 */
export interface CommandAssignRendererToAreaDto<TArea extends Alias = Alias>
	extends CommandFrame, LocationRendererOutput<TArea> {
	/**
	 * Path of the Renderer to assign
	 */
	path: PathTree;
	type: CommandType.ASSIGN_RENDERER_TO_AREA;
}
