import type { AliasPathMap, TreeNodeDto } from "../structure";

/**
 * Data Transfer Object for a Renderer
 */
export interface RendererDto extends TreeNodeDto {
	/**
	 * Map of Renderable paths for bindings
	 */
	aliasMap?: AliasPathMap;
}
