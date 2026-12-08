import type { CommandFrame } from "./CommandFrame";
import type { Block } from "../engine";
import { CommandType } from "../enumerable";

/**
 * Creates a Block instance in the Renderable forest of the Engine
 */
export interface CommandCreateBlockDto<TData = unknown> extends CommandFrame {
	dto: Block<TData>["dto"];
	type: CommandType.CREATE_BLOCK;
}
