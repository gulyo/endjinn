import type { CommandFrame } from "./CommandFrame";
import { CommandType } from "../enumerable";
import type { Block } from "../engine";

/**
 * Creates a new Bucket
 */
export interface CommandCreateBlockDto extends CommandFrame {
	/**
	 * DTO of the new Bucket.
	 */
	dto: Block["dto"];
	type: CommandType.CREATE_BLOCK;
}
