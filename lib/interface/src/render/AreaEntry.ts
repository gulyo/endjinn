import type { Renderer } from "./Renderer";
import type { Alias } from "../structure";

/**
 * Container item for Area
 */
export interface AreaEntry<TAlias extends Alias = Alias> {
	/**
	 * Alias of the Renderable
	 */
	alias: TAlias;
	/**
	 * The Renderer in the area
	 */
	renderer: Renderer;

	/**
	 * Weight to set the order of Renderer-s
	 */
	weight?: number;
}
