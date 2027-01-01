import { CommandType } from "@endjinn/interface";

/**
 * Command types known to leave the Engine structure intact: they only change payloads (Module content) or read the
 * structure. Every other Command type, custom ones included, invalidates the cached structure.
 */
export const COMMAND_TYPES_KEEPING_STRUCTURE: ReadonlySet<string> = new Set<string>([
	CommandType.REQUEST_STRUCTURE,
	CommandType.UPDATE_RENDERABLE,
]);
