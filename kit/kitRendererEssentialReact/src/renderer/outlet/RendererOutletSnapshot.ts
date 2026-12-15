import type { Snapshot } from "../../interface";
import type { RendererOutletAlias } from "./RendererOutletAlias";
import type { ModuleOutletPayload } from "@endjinn/kit-module-essential";

export interface RendererOutletSnapshot extends Snapshot<RendererOutletAlias> {
	outlet: ModuleOutletPayload;
}
