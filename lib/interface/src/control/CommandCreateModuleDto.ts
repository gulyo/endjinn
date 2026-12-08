import type { CommandFrame } from "./CommandFrame";
import { CommandType } from "../enumerable";
import type { Module } from "../stateManagement";

/**
 * Creates a Module instance in the Renderable forest of the Engine
 */
export interface CommandCreateModuleDto<TData = unknown> extends CommandFrame {
	dto: Module<TData>["dto"];
	type: CommandType.CREATE_MODULE;
}
