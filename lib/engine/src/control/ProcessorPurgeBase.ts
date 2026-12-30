import { ProcessorBase } from "./ProcessorBase";
import {
	type CommandDeleteRenderableDto,
	type CommandDto,
	type CommandPurgeRendererDto,
	type CommandPurgeTriggerDto,
	CommandType,
	MessageSystemWarningType,
	MessageType,
	type PathTree,
	type Watcher,
} from "@endjinn/interface";
import { commandHeader, DEFAULT_RENDERER_WEIGHT, generatePUid } from "@endjinn/util";

/**
 * Base of the Processors purging a Watcher (Renderer, Trigger): instructs a `DELETE_RENDERABLE` Command for every distinct
 * Renderable path of the `aliasMap` of the Watcher. A Watcher disposes itself when a watched Renderable is disposed, so the
 * Watcher is deleted by the first of those Commands. A Watcher without bound Renderables would never dispose itself,
 * so a `DELETE_RENDERER` / `DELETE_TRIGGER` Command (`deleteCommandType`) deletes it directly instead.
 *
 * When the path does not lead to a Watcher, nothing is deleted and a `SYSTEM_WARNING` Message
 * (`MessageSystemWarningType.INVALID_PATH`, payload: the path) is transmitted through the Engine.
 */
export abstract class ProcessorPurgeBase extends ProcessorBase {
	protected abstract readonly commandType: CommandType.PURGE_RENDERER | CommandType.PURGE_TRIGGER;
	protected abstract readonly deleteCommandType: CommandType.DELETE_RENDERER | CommandType.DELETE_TRIGGER;

	protected abstract findWatcher(path: PathTree): Watcher | undefined;

	public process(command: CommandDto): boolean {
		if (command.type !== this.commandType) {
			return false;
		}

		const watcher = this.findWatcher(command.path);
		if (!watcher) {
			this.warnInvalidPath(command);
			return false;
		}

		if (Object.keys(watcher.dto.aliasMap ?? {}).length === 0) {
			this.sysArgs.engine?.instruct({
				...commandHeader(),
				type: this.deleteCommandType,
				path: command.path,
			});
			return true;
		}

		const paths = new Map<string, PathTree>();
		Object.values<PathTree>(watcher.dto.aliasMap ?? {}).forEach((path) => {
			paths.set(JSON.stringify(path), path);
		});
		const commands = Array.from(paths.values(), (path) => ({
			...commandHeader(),
			type: CommandType.DELETE_RENDERABLE,
			path,
		})) satisfies CommandDeleteRenderableDto[];
		this.sysArgs.engine?.instruct(commands);
		return true;
	}

	protected warnInvalidPath(command: CommandPurgeRendererDto | CommandPurgeTriggerDto): void {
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
