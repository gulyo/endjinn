import type { Module } from "@endjinn/interface";
import type { ModuleSendDataPayload } from "./ModuleSendDataPayload";

/**
 * Supports a Renderer that displays a button which sends the data of the other Modules of the Renderer to the logic
 * outside of the Engine.
 */
export interface ModuleSendData extends Module<ModuleSendDataPayload> {
	readonly dto: Module<ModuleSendDataPayload>["dto"];
}
