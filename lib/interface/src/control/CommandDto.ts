import type { CommandCreateRenderableDto } from "./CommandCreateRenderableDto";
import type { CommandUpdateRenderableDto } from "./CommandUpdateRenderableDto";

/**
 * A CommandDto is a JSON object with a specific structure.
 * The app is controlled through Commands.
 */
export type CommandDto = CommandCreateRenderableDto | CommandUpdateRenderableDto;
