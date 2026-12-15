import type { Alias, Renderer } from "@endjinn/interface";
import type { RendererOutletSnapshot } from "./RendererOutletSnapshot";

export interface RendererOutletComponentProps extends RendererOutletSnapshot {
	rendererSelectorFn?: (alias: Alias) => Renderer;
}
