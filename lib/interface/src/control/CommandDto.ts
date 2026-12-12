import type { CommandCreateRenderableDto } from "./CommandCreateRenderableDto";
import type { CommandCreateRendererDto } from "./CommandCreateRendererDto";
import type { CommandUpdateRenderableDto } from "./CommandUpdateRenderableDto";
import type { CommandAskRendererDto } from "./askRenderer";

/**
 * A CommandDto is a JSON object with a specific structure.
 * The app is controlled through Commands.
 */
export type CommandDto =
	CommandCreateRenderableDto | CommandCreateRendererDto | CommandUpdateRenderableDto | CommandAskRendererDto;
