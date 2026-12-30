import type { CommandFrame } from "./CommandFrame";
import { CommandType } from "../enumerable";
import type { PathTree } from "../structure";

/**
 * Purges the Renderer found at `path` in the Renderer forest of the Engine: every Renderable its `aliasMap` binds is deleted with a
 * `DELETE_RENDERABLE` Command, and the Renderer, as a Watcher of those Renderables, disposes itself.
 * A Renderer without any bound Renderable is deleted with a `DELETE_RENDERER` Command instead.
 */
export interface CommandPurgeRendererDto extends CommandFrame {
	/**
	 * Absolute path of the Renderer to be purged
	 */
	path: PathTree;
	type: CommandType.PURGE_RENDERER;
}
