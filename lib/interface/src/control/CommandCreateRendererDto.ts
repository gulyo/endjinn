import type { CommandFrame } from "./CommandFrame";
import type { Renderer } from "../render";
import { CommandType } from "../enumerable";

/**
 * Creates a Renderer instance in the Renderer forest of the Engine
 */
export interface CommandCreateRendererDto extends CommandFrame {
	dto: Renderer["dto"];
	type: CommandType.CREATE_RENDERER;
}
