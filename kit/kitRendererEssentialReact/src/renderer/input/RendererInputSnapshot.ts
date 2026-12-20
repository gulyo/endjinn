import type { Snapshot } from "../../interface";
import type { RendererInputAlias } from "./RendererInputAlias";
import type { ModuleInputPayload } from "@endjinn/kit-module-essential";

export interface RendererInputSnapshot extends Snapshot<RendererInputAlias> {
	input: ModuleInputPayload;
}
