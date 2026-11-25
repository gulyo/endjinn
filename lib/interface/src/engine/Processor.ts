import type { Providable } from "../injection";
import type { CommandDto } from "../control";
import { type DTO_TYPE } from "../branding";
import type { ProcessorDto } from "./ProcessorDto";

/**
 * A Processor is the tool for conditionally processing Commands.
 */
export interface Processor extends Providable {
	readonly [DTO_TYPE]: ProcessorDto;

	/**
	 * Accepts a Command.
	 * Returns `true` in case the Processor was activated by this particular Command.
	 * @param command
	 */
	process(command: CommandDto): boolean;
}
