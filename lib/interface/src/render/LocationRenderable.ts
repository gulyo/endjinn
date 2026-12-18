import type { Alias } from "../structure";

/**
 * Placement of the Output of a Renderer
 *
 * A Renderer produces Output with the `render` function. As Renderer-s can be rendered inside other Renderers,
 * the placement should be defined.
 */
export interface LocationRendererOutput<TArea extends Alias = Alias> {
	/**
	 * Renderers can define / implement Area-s that assort their Child Renderer-s into groups.
	 * Renderer-s will be placed inside Areas, in case the parent Renderer supports this feature.
	 */
	area?: TArea;
	/**
	 * This is the property Renderer-s are ordered by inside an Area
	 */
	weight?: number;
}
