import type { Alias, AliasPathMap, TreeNodeDto } from "../structure";

/**
 * Data Transfer Object for a Renderer
 */
export interface RendererDto<TAlias extends Alias = Alias> extends TreeNodeDto {
	/**
	 * Map of Renderable paths for bindings
	 */
	aliasMap?: AliasPathMap<TAlias>;
}
