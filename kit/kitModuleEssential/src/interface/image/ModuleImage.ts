import type { Module } from "@endjinn/interface";
import type { ModuleImagePayload } from "./ModuleImagePayload";

/**
 * Supports a Renderer that displays an image - the source is either an url or an inline base64 data url
 */
export interface ModuleImage extends Module<ModuleImagePayload> {
	readonly dto: Module<ModuleImagePayload>["dto"];
}
