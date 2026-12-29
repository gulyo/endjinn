import type { CommandAssignRendererToAreaDto } from "./CommandAssignRendererToAreaDto";
import type { CommandCreateRenderableDto } from "./CommandCreateRenderableDto";
import type { CommandCreateRendererDto } from "./CommandCreateRendererDto";
import type { CommandDeleteModuleDto } from "./CommandDeleteModuleDto";
import type { CommandUpdateRenderableDto } from "./CommandUpdateRenderableDto";
import type { CommandAskRendererDto } from "./askRenderer";

/**
 * A CommandDto is a JSON object with a specific structure.
 * The app is controlled through Commands.
 */
export type CommandDto =
	| CommandAssignRendererToAreaDto
	| CommandCreateRenderableDto
	| CommandCreateRendererDto
	| CommandDeleteModuleDto
	| CommandUpdateRenderableDto
	| CommandAskRendererDto;
