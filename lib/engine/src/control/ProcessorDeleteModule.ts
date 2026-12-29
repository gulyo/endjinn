import { ProcessorBase } from "./ProcessorBase";
import {
	type CommandDeleteModuleDto,
	type CommandDto,
	CommandType,
	MessageSystemWarningType,
	MessageType,
	ProviderName,
} from "@endjinn/interface";
import { DEFAULT_RENDERER_WEIGHT, generatePUid } from "@endjinn/util";

/**
 * Disposes the Module found at the `path` of a `DELETE_MODULE` Command, together with its sub-tree.
 *
 * When the path does not lead to a Module, nothing is deleted and a `SYSTEM_WARNING` Message
 * (`MessageSystemWarningType.INVALID_PATH`, payload: the path) is transmitted through the Engine.
 */
export class ProcessorDeleteModule extends ProcessorBase {
	public process(command: CommandDto): boolean {
		if (command.type !== CommandType.DELETE_MODULE) {
			return false;
		}

		const module = this.sysArgs.engine?.getRenderable(command.path);
		if (module?.dto.providerName !== ProviderName.MODULE) {
			this.warnInvalidPath(command);
			return false;
		}

		module[Symbol.dispose]();
		return true;
	}

	protected warnInvalidPath(command: CommandDeleteModuleDto): void {
		const engine = this.sysArgs.engine;
		void engine?.transmit({
			type: MessageType.SYSTEM_WARNING,
			warning: MessageSystemWarningType.INVALID_PATH,
			payload: command.path,
			commandPUid: command.pUid,
			commandType: command.type,
			header: {
				counter: 0,
				defaultWeight: DEFAULT_RENDERER_WEIGHT,
				engineId: engine.pUid,
				pUid: generatePUid(),
				timestamp: Date.now(),
			},
		});
	}
}
