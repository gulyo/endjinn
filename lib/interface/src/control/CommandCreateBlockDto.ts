import type { CommandFrame } from "./CommandFrame";
import { CommandType } from "../enumerable";
import { type DTO_TYPE } from "../branding";
import type { Block } from "../engine";

/**
 * Creates a new Bucket
 */
export interface CommandCreateBlockDto extends CommandFrame {
	/**
	 * DTO of the new Bucket.
	 */
	dto: Block[typeof DTO_TYPE];
	type: CommandType.CREATE_BLOCK;
}
