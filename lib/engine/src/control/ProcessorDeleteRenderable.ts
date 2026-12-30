import { ProcessorBase } from "./ProcessorBase";
import {
	type CommandDeleteRenderableDto,
	type CommandDto,
	CommandType,
	MessageSystemWarningType,
	MessageType,
} from "@endjinn/interface";
import { DEFAULT_RENDERER_WEIGHT, generatePUid } from "@endjinn/util";

/**
 * Disposes the Renderable (Module or Block) found at the `path` of a `DELETE_RENDERABLE` Command, together with its sub-tree.
 *
 * When the path does not lead to a Renderable, nothing is deleted and a `SYSTEM_WARNING` Message
 * (`MessageSystemWarningType.INVALID_PATH`, payload: the path) is transmitted through the Engine.
 */
export class ProcessorDeleteRenderable extends ProcessorBase {
	public process(command: CommandDto): boolean {
		if (command.type !== CommandType.DELETE_RENDERABLE) {
			return false;
		}

		const renderable = this.sysArgs.engine?.getRenderable(command.path);
		if (!renderable) {
			this.warnInvalidPath(command);
			return false;
		}

		renderable[Symbol.dispose]();
		return true;
	}

	protected warnInvalidPath(command: CommandDeleteRenderableDto): void {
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
