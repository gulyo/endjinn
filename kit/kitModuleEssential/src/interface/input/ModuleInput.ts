import type { Module } from "@endjinn/interface";
import type { ModuleInputPayload } from "./ModuleInputPayload";

/**
 * Supports a Renderer that displays an input field: a `ModulePrimitive` (value + label) extended with the optional
 * attributes of an HTML `input` element.
 */
export interface ModuleInput extends Module<ModuleInputPayload> {
	readonly dto: Module<ModuleInputPayload>["dto"];
}
