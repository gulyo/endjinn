import type { CommandFrame } from "./CommandFrame";
import { CommandType } from "../enumerable";

/**
 * Asks the Engine to transmit its structure (`Engine.structure()`) in a `SYSTEM_STRUCTURE` Message, through every
 * Courier. The structure is cached by the Engine, so requesting it is cheap while nothing changes.
 */
export interface CommandRequestStructureDto extends CommandFrame {
	type: CommandType.REQUEST_STRUCTURE;
}
