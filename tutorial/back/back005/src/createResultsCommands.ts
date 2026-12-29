import {
	type CommandCreateModuleDto,
	type CommandCreateRendererDto,
	CommandType,
	ProviderName,
} from "@endjinn/interface";
import type { ModuleOutletPayload } from "@endjinn/kit-module-essential";
import type { RendererLayoutSingleArea, RendererOutletAlias } from "@endjinn/kit-renderer-essential-react";
import { commandHeader, DEFAULT_RENDERER_WEIGHT } from "@endjinn/util";
import { MAIN_AREA, MAIN_PATH, RENDERER_KEY_OUTLET, RESULTS_NAME } from "./reducer.constant";

/**
 * Commands that create the `results` Outlet: its `ModuleOutlet` and the `outlet` Renderer in the `main` Layout.
 * @param weight weight of the Renderer in the Area
 */
export const createResultsCommands = (
	weight: number = DEFAULT_RENDERER_WEIGHT,
): [
	CommandCreateModuleDto<ModuleOutletPayload>,
	CommandCreateRendererDto<RendererOutletAlias, RendererLayoutSingleArea>,
] => [
	{
		...commandHeader(),
		type: CommandType.CREATE_MODULE,
		dto: { path: [RESULTS_NAME], content: {}, providerName: ProviderName.MODULE },
	},
	{
		...commandHeader(),
		type: CommandType.CREATE_RENDERER,
		dto: { path: [...MAIN_PATH, RESULTS_NAME], key: RENDERER_KEY_OUTLET, aliasMap: { outlet: [RESULTS_NAME] } },
		area: MAIN_AREA,
		weight,
	},
];
