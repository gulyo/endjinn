import { type Alias, type CommandUpdateRenderableDto, CommandType } from "@endjinn/interface";
import type { ModuleOutletPayload } from "@endjinn/kit-module-essential";
import { commandHeader } from "@endjinn/util";
import { RESULTS_PATH } from "./reducer.constant";

/**
 * Command that shows a gallery in the `results` Outlet: it adds the label of the gallery to the labels of the existing
 * ones (an update replaces the whole `rendererLabelMap`) and makes it the active Renderer.
 * @param name alias of the gallery Renderer
 * @param label what the Outlet displays for the gallery
 * @param labels the current `rendererLabelMap` of the Outlet
 */
export const createOutletUpdateCommand = (
	name: Alias,
	label: string,
	labels: ModuleOutletPayload["rendererLabelMap"] = {},
): CommandUpdateRenderableDto<ModuleOutletPayload> => ({
	...commandHeader(),
	type: CommandType.UPDATE_RENDERABLE,
	path: RESULTS_PATH,
	payload: { activeRenderer: name, rendererLabelMap: { ...labels, [name]: label } },
});
