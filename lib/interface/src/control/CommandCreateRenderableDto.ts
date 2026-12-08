import type { CommandCreateBlockDto } from "./CommandCreateBlockDto";
import type { CommandCreateModuleDto } from "./CommandCreateModuleDto";

/**
 * Creates a Renderable instance in the Renderable forest of the Engine
 */
export type CommandCreateRenderableDto = CommandCreateBlockDto | CommandCreateModuleDto;
