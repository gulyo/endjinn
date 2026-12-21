import type { Alias, TreeNode } from "../structure";
import type { LifeCycleDto, Source } from "../communication";
import type { Renderable } from "../render";
import type { AliasRenderableMap } from "../util";
import type { WatcherDto } from "./WatcherDto";

/**
 * A Watcher subscribes to the Renderables bound by its `aliasMap` and reacts to their changes
 * (`LifeCycleEventType.UPDATED`). It disposes itself when a watched Renderable is disposing.
 *
 * Renderers and Triggers are Watchers: they differ only in what they do on a change.
 */
export interface Watcher<TAlias extends Alias = Alias> extends TreeNode, Source<LifeCycleDto> {
	/**
	 * Alias based map of Renderables watched by the Watcher
	 */
	readonly aliasMap: AliasRenderableMap<TAlias>;
	readonly dto: WatcherDto<TAlias>;

	/**
	 * Called whenever a watched Renderable has been updated
	 * @param args
	 */
	onRenderableUpdate(args: { renderable: Renderable; alias: TAlias }): void;
}
