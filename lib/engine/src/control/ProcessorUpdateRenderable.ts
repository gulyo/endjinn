import { ProcessorBase } from "./ProcessorBase";
import { type CommandDto, CommandType } from "@endjinn/interface";

/**
 * Simply logs all Commands using the project logger.
 */
export class ProcessorUpdateRenderable extends ProcessorBase {
	public process(command: CommandDto): boolean {
		if (command.type !== CommandType.UPDATE_RENDERABLE) {
			return false;
		}

		this.sysArgs.engine?.getRenderable(command.path)?.update?.(command.payload);

		return true;
	}
}
