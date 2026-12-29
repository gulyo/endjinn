import {
	type CommandCreateModuleDto,
	type CommandCreateRendererDto,
	CommandType,
	ProviderName,
} from "@endjinn/interface";
import type { ModuleInputPayload } from "@endjinn/kit-module-essential";
import type { RendererInputAlias, RendererLayoutSingleArea } from "@endjinn/kit-renderer-essential-react";
import { commandHeader, DEFAULT_RENDERER_WEIGHT } from "@endjinn/util";
import { MAIN_AREA, MAIN_PATH, QUERY_NAME, RENDERER_KEY_INPUT } from "./reducer.constant";

/**
 * Commands that create the `Query` text input: its `ModuleInput` and the `input` Renderer in the `main` Layout.
 * @param weight weight of the Renderer in the Area
 */
export const createQueryCommands = (
	weight: number = DEFAULT_RENDERER_WEIGHT,
): [
	CommandCreateModuleDto<ModuleInputPayload>,
	CommandCreateRendererDto<RendererInputAlias, RendererLayoutSingleArea>,
] => [
	{
		...commandHeader(),
		type: CommandType.CREATE_MODULE,
		dto: { path: [QUERY_NAME], content: { label: QUERY_NAME, primitive: "" }, providerName: ProviderName.MODULE },
	},
	{
		...commandHeader(),
		type: CommandType.CREATE_RENDERER,
		dto: { path: [...MAIN_PATH, QUERY_NAME], key: RENDERER_KEY_INPUT, aliasMap: { input: [QUERY_NAME] } },
		area: MAIN_AREA,
		weight,
	},
];
