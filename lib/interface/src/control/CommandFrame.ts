import type { DataTransferObject } from "../communication";
import type { PUid } from "../PUid";
import { CommandType } from "../enumerable";

/**
 * FrameDto is the common structure of all Commands.
 * Every CommandDto must extend FrameDto.
 */
export interface CommandFrame extends DataTransferObject {
	/**
	 * Each command must have a unique identifier.
	 */
	pUid: PUid;
	/**
	 * Linux timestamp.
	 * The order of commands is important, this timestamp is used to validate execution order.
	 */
	timestamp: number;

	/**
	 * Type of the actual Command.
	 * This is the main sorting property.
	 *
	 * `string` type is accepted, because custom commands are permitted.
	 */
	type: CommandType | string;
}
