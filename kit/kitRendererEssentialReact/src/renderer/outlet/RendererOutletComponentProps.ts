import type { Alias, Renderer } from "@endjinn/interface";
import type { RendererOutletSnapshot } from "./RendererOutletSnapshot";

export interface RendererOutletComponentProps extends RendererOutletSnapshot {
	/** Purges the Renderer with the given alias and removes it from the outlet Module. */
	deleteRenderer?: (alias: Alias) => void;
	rendererSelectorFn?: (alias: Alias) => Renderer;
	/** Activates the Renderer with the given alias (updates `activeRenderer` of the outlet Module). */
	selectRenderer?: (alias: Alias) => void;
}
