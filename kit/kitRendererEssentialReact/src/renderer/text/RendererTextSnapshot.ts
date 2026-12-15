import type { Snapshot } from "../../interface";
import type { RendererTextAlias } from "./RendererTextAlias";
import type { ModulePrimitivePayload } from "@endjinn/kit-module-essential";

export interface RendererTextSnapshot extends Snapshot<RendererTextAlias> {
	text: ModulePrimitivePayload;
}
