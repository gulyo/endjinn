import type { CommandAssignRendererToAreaDto } from "./CommandAssignRendererToAreaDto";
import type { CommandCreateRenderableDto } from "./CommandCreateRenderableDto";
import type { CommandCreateRendererDto } from "./CommandCreateRendererDto";
import type { CommandCreateTriggerDto } from "./CommandCreateTriggerDto";
import type { CommandDeleteRenderableDto } from "./CommandDeleteRenderableDto";
import type { CommandDeleteRendererDto } from "./CommandDeleteRendererDto";
import type { CommandDeleteTriggerDto } from "./CommandDeleteTriggerDto";
import type { CommandPurgeRendererDto } from "./CommandPurgeRendererDto";
import type { CommandPurgeTriggerDto } from "./CommandPurgeTriggerDto";
import type { CommandRequestStructureDto } from "./CommandRequestStructureDto";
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
	| CommandCreateTriggerDto
	| CommandDeleteRenderableDto
	| CommandDeleteRendererDto
	| CommandPurgeRendererDto
	| CommandDeleteTriggerDto
	| CommandPurgeTriggerDto
	| CommandRequestStructureDto
	| CommandUpdateRenderableDto
	| CommandAskRendererDto;
