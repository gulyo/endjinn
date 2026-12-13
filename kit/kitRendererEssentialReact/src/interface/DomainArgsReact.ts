import type { Alias, DomainArgs, Renderer } from "@endjinn/interface";

export interface DomainArgsReact extends DomainArgs {
	/**
	 * Optional function to inject Renderer-s from external Engine instances
	 */
	rendererSelectorFn?: (alias: Alias) => Renderer;
}
