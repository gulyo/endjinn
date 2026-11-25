import { type DTO_TYPE } from "../branding";
import type { EngineDto } from "./EngineDto";
import type { Block } from "./Block";
import type { InstructFn } from "./InstructFn";

/**
 * Main orchestrator of the app
 */
export interface Engine extends Block {
	readonly [DTO_TYPE]: EngineDto;

	/**
	 * Entry point for issuing Commands
	 */
	get instruct(): InstructFn;
}
