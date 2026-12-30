import { ProcessorBase } from "./ProcessorBase";
import {
	type CommandDeleteRendererDto,
	type CommandDto,
	CommandType,
	MessageSystemWarningType,
	MessageType,
} from "@endjinn/interface";
import { DEFAULT_RENDERER_WEIGHT, generatePUid } from "@endjinn/util";

/**
 * Disposes the Renderer found at the `path` of a `DELETE_RENDERER` Command, together with its sub-tree.
 *
 * Disposing handles the structure: the Renderer is detached from its parent, removed from the Renderer Manager (roots)
 * and dropped from the Area of a Layout through their dispose handlers. The Modules it watches are left alone.
 *
 * When the path does not lead to a Renderer, nothing is deleted and a `SYSTEM_WARNING` Message
 * (`MessageSystemWarningType.INVALID_PATH`, payload: the path) is transmitted through the Engine.
 */
export class ProcessorDeleteRenderer extends ProcessorBase {
	public process(command: CommandDto): boolean {
		if (command.type !== CommandType.DELETE_RENDERER) {
			return false;
		}

		const renderer = this.sysArgs.engine?.getRenderer(command.path);
		if (!renderer) {
			this.warnInvalidPath(command);
			return false;
		}

		renderer[Symbol.dispose]();
		return true;
	}

	protected warnInvalidPath(command: CommandDeleteRendererDto): void {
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
