import type { Alias, AliasPathMap, TreeNodeDto } from "../structure";

/**
 * Data Transfer Object for a Watcher
 */
export interface WatcherDto<TAlias extends Alias = Alias> extends TreeNodeDto {
	/**
	 * Map of Renderable paths for bindings
	 */
	aliasMap?: AliasPathMap<TAlias>;
}
