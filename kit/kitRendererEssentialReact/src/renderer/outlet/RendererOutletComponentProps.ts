import type { ModuleOutletPayload } from "@endjinn/kit-module-essential";
import type { Alias, Renderer } from "@endjinn/interface";

export interface RendererOutletComponentProps extends ModuleOutletPayload {
	rendererSelectorFn?: (alias: Alias) => Renderer;
}
