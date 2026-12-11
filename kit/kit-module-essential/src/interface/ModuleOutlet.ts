import type { ModuleOutletPayload } from "./ModuleOutletPayload";
import type { Module } from "@endjinn/interface";

export interface ModuleOutlet extends Module<ModuleOutletPayload> {
	readonly dto: Module<ModuleOutletPayload>["dto"];
}
