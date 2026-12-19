import type { Alias, Engine, Renderer } from "@endjinn/interface";

/**
 * The step currently served by `rendererSelectorFn`.
 */
export interface ActiveStep {
	/** Alias the step was requested with. */
	alias: Alias;
	/** Engine created for the step; disposed when another step is requested. */
	engine: Engine;
	/** The `main` Renderer of the step's Engine. */
	renderer: Renderer;
}
