import { type CommandUpdateRenderableDto, CommandType, type PathTree } from "@endjinn/interface";
import type { ModuleToastUpdate } from "@endjinn/kit-module-essential";
import { commandHeader } from "@endjinn/util";
import { TOAST_PATH } from "./reducer.constant";

/**
 * Command that adds a Toast to the `ModuleToast` the step created (`toast`): the user sees it in the corner of the
 * `main` Layout, for the default time.
 * @param message the text of the Toast
 * @param variant the kind of the Toast
 * @param path path of the Toast Module
 */
export const createToastCommand = (
	message: string,
	variant: NonNullable<ModuleToastUpdate["toast"]>["variant"] = "info",
	path: PathTree = TOAST_PATH,
): CommandUpdateRenderableDto<ModuleToastUpdate> => ({
	...commandHeader(),
	type: CommandType.UPDATE_RENDERABLE,
	path,
	payload: { toast: { message, variant } },
});
