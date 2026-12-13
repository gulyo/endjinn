import type { Alias, Renderer } from "@endjinn/interface";

/**
 * Library level arguments provided by the consumer
 */
export interface LibraryArgs {
	/**
	 * Optional function to inject Renderer-s from external Engine instances
	 */
	rendererSelectorFn?: (alias: Alias) => Renderer;
}
