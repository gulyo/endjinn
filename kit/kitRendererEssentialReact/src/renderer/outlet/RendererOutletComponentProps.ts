import type { Alias, Renderer } from "@endjinn/interface";
import type { RendererOutletSnapshot } from "./RendererOutletSnapshot";

export interface RendererOutletComponentProps extends RendererOutletSnapshot {
	rendererSelectorFn?: (alias: Alias) => Renderer;
	/** Activates the Renderer with the given alias (updates `activeRenderer` of the outlet Module). */
	selectRenderer?: (alias: Alias) => void;
}
