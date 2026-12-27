import type { Snapshot } from "../../interface";
import type { RendererSendDataAlias } from "./RendererSendDataAlias";
import type { ModuleSendDataPayload } from "@endjinn/kit-module-essential";

export interface RendererSendDataSnapshot extends Snapshot<RendererSendDataAlias> {
	sendData: ModuleSendDataPayload;
}
