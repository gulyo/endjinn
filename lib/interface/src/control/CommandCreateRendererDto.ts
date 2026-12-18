import type { CommandFrame } from "./CommandFrame";
import type { LocationRendererOutput, Renderer } from "../render";
import { CommandType } from "../enumerable";
import type { Alias } from "../structure";

/**
 * Creates a Renderer instance in the Renderer forest of the Engine
 */
export interface CommandCreateRendererDto<TAlias extends Alias = Alias, TArea extends Alias = Alias>
	extends CommandFrame, LocationRendererOutput<TArea> {
	dto: Renderer<TAlias>["dto"];
	type: CommandType.CREATE_RENDERER;
}
