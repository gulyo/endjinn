import type { Engine, PathTree } from "@endjinn/interface";

/**
 * Root component for a Renderer
 */
export interface RendererWrapperComponentProps {
	/**
	 * The Engine controlling the Renderer
	 */
	engine: Engine;
	/**
	 * Path to the Renderer
	 */
	path: PathTree;
}
