import type { Alias } from "../structure";

/**
 * Serialized entry of an Area: which child Renderer it holds and with which weight.
 */
export interface LayoutAreaEntryDto<TAlias extends Alias = Alias> {
	/**
	 * Alias of the child Renderer
	 */
	alias: TAlias;

	/**
	 * Weight to set the order of Renderer-s. Omitted when the entry has none.
	 */
	weight?: number;
}
