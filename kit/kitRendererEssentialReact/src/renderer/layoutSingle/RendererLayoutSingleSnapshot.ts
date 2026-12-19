import type { Snapshot } from "../../interface";
import type { RendererLayoutSingleAlias } from "./RendererLayoutSingleAlias";
import type { RendererLayoutSingleArea } from "./RendererLayoutSingleArea";
import type { ModuleLayoutPayload } from "@endjinn/kit-module-essential";

export interface RendererLayoutSingleSnapshot extends Snapshot<RendererLayoutSingleAlias> {
	layout: ModuleLayoutPayload<RendererLayoutSingleArea>;
}
