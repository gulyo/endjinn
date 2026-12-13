import type { Alias } from "@endjinn/interface";

/**
 * Supporting module for Outlet Renderers
 */
export interface ModuleOutletPayload {
	/**
	 * Alias of the active Renderer
	 */
	activeRenderer?: Alias;
	/**
	 * Human-readable labels for Renderers
	 */
	rendererLabelMap?: { [key: Alias]: string };
	/**
	 * Flag that indicates the Renderer should use the Renderer selector function (usually provided in LibraryArgs)
	 */
	useRendererSelector?: boolean;
}
