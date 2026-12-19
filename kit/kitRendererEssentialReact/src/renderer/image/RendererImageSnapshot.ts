import type { Snapshot } from "../../interface";
import type { RendererImageAlias } from "./RendererImageAlias";
import type { ModuleImagePayload } from "@endjinn/kit-module-essential";

export interface RendererImageSnapshot extends Snapshot<RendererImageAlias> {
	image: ModuleImagePayload;
}
