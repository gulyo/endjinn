import type { Module } from "@endjinn/interface";
import type { ModuleLayoutPayload } from "./ModuleLayoutPayload";

/**
 * Basic support Module for Layouts
 */
export interface ModuleLayout extends Module<ModuleLayoutPayload> {
	readonly dto: Module<ModuleLayoutPayload>["dto"];
}
