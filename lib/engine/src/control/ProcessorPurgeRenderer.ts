import { ProcessorPurgeBase } from "./ProcessorPurgeBase";
import { CommandType, type PathTree, type Watcher } from "@endjinn/interface";

/**
 * Handles `PURGE_RENDERER` Commands: deletes the Renderables bound by the `aliasMap` of the Renderer at `path`, which disposes the
 * Renderer; without an `aliasMap` entry it instructs a `DELETE_RENDERER` Command instead. See `ProcessorPurgeBase`.
 */
export class ProcessorPurgeRenderer extends ProcessorPurgeBase {
	protected readonly commandType = CommandType.PURGE_RENDERER;
	protected readonly deleteCommandType = CommandType.DELETE_RENDERER;

	protected findWatcher(path: PathTree): Watcher | undefined {
		return this.sysArgs.engine?.getRenderer(path);
	}
}
