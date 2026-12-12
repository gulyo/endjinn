import type { ModuleOutletPayload } from "./ModuleOutletPayload";
import type { Module } from "@endjinn/interface";

/**
 * Supports a Renderer that act like an outlet - renders null or one of the Renderers managed by it
 */
export interface ModuleOutlet extends Module<ModuleOutletPayload> {
	readonly dto: Module<ModuleOutletPayload>["dto"];
}
