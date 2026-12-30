import { ProcessorPurgeBase } from "./ProcessorPurgeBase";
import { CommandType, type PathTree, type Watcher } from "@endjinn/interface";

/**
 * Handles `PURGE_TRIGGER` Commands: deletes the Renderables bound by the `aliasMap` of the Trigger at `path`, which disposes the
 * Trigger; without an `aliasMap` entry it instructs a `DELETE_TRIGGER` Command instead. See `ProcessorPurgeBase`.
 */
export class ProcessorPurgeTrigger extends ProcessorPurgeBase {
	protected readonly commandType = CommandType.PURGE_TRIGGER;
	protected readonly deleteCommandType = CommandType.DELETE_TRIGGER;

	protected findWatcher(path: PathTree): Watcher | undefined {
		return this.sysArgs.engine?.getTrigger(path);
	}
}
