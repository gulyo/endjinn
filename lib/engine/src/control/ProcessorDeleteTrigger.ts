import { ProcessorBase } from "./ProcessorBase";
import {
	type CommandDeleteTriggerDto,
	type CommandDto,
	CommandType,
	MessageSystemWarningType,
	MessageType,
} from "@endjinn/interface";
import { DEFAULT_RENDERER_WEIGHT, generatePUid } from "@endjinn/util";

/**
 * Disposes the Trigger found at the `path` of a `DELETE_TRIGGER` Command, together with its sub-tree.
 *
 * Disposing handles the structure: the Trigger is detached from its parent, removed from the Trigger Manager (roots)
 * through dispose handlers. The Modules it watches are left alone.
 *
 * When the path does not lead to a Trigger, nothing is deleted and a `SYSTEM_WARNING` Message
 * (`MessageSystemWarningType.INVALID_PATH`, payload: the path) is transmitted through the Engine.
 */
export class ProcessorDeleteTrigger extends ProcessorBase {
	public process(command: CommandDto): boolean {
		if (command.type !== CommandType.DELETE_TRIGGER) {
			return false;
		}

		const trigger = this.sysArgs.engine?.getTrigger(command.path);
		if (!trigger) {
			this.warnInvalidPath(command);
			return false;
		}

		trigger[Symbol.dispose]();
		return true;
	}

	protected warnInvalidPath(command: CommandDeleteTriggerDto): void {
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
