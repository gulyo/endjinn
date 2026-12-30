import type { CommandFrame } from "./CommandFrame";
import { CommandType } from "../enumerable";
import type { PathTree } from "../structure";

/**
 * Purges the Trigger found at `path` in the Trigger forest of the Engine: every Renderable its `aliasMap` binds is deleted with a
 * `DELETE_RENDERABLE` Command, and the Trigger, as a Watcher of those Renderables, disposes itself.
 * A Trigger without any bound Renderable is deleted with a `DELETE_TRIGGER` Command instead.
 */
export interface CommandPurgeTriggerDto extends CommandFrame {
	/**
	 * Absolute path of the Trigger to be purged
	 */
	path: PathTree;
	type: CommandType.PURGE_TRIGGER;
}
