import { ProcessorBase } from "./ProcessorBase";
import { type CommandDto } from "@endjinn/interface";
import { logger } from "@endjinn/util";

/**
 * Simply logs all Commands using the project logger.
 */
export class ProcessorDebug extends ProcessorBase {
	public process(command: CommandDto): boolean {
		logger.debug(command);

		return true;
	}
}
