import type { Snapshot } from "../../interface";
import type { RendererToastAlias } from "./RendererToastAlias";
import type { ModuleToastPayload } from "@endjinn/kit-module-essential";

export interface RendererToastSnapshot extends Snapshot<RendererToastAlias> {
	toast: ModuleToastPayload;
}
