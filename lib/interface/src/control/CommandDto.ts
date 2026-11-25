import type { CommandCreateBucketDto } from "./CommandCreateBucketDto";
import type { CommandCreateModuleDto } from "./CommandCreateModuleDto";

/**
 * A CommandDto is a JSON object with a specific structure.
 * The app is controlled through Commands.
 */
export type CommandDto = CommandCreateBucketDto | CommandCreateModuleDto;
