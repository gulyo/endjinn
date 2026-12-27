import type { ModuleInputPayload } from "@endjinn/kit-module-essential";

/**
 * One input of the demo: the name of its Module (and Renderer) path segment, and the initial payload.
 */
export interface InputDemoEntry {
	content: ModuleInputPayload;
	name: string;
}
