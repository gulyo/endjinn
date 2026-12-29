import {
	type AliasPathMap,
	type CommandCreateModuleDto,
	type CommandCreateRendererDto,
	CommandType,
	ProviderName,
} from "@endjinn/interface";
import type { ModuleSendDataPayload } from "@endjinn/kit-module-essential";
import type { RendererLayoutSingleArea, RendererSendDataAlias } from "@endjinn/kit-renderer-essential-react";
import { commandHeader, DEFAULT_RENDERER_WEIGHT } from "@endjinn/util";
import { MAIN_AREA, MAIN_PATH, QUERY_NAME, RENDERER_KEY_SEND_DATA, SEND_ACTION, SEND_NAME } from "./reducer.constant";

/**
 * Commands that create the `Send` button: its `ModuleSendData` and the `sendData` Renderer in the `main` Layout. The
 * Renderer is bound to the Module of the `Query` input, so a click transmits its data.
 * @param weight weight of the Renderer in the Area
 */
export const createSendCommands = (
	weight: number = DEFAULT_RENDERER_WEIGHT,
): [
	CommandCreateModuleDto<ModuleSendDataPayload>,
	CommandCreateRendererDto<RendererSendDataAlias, RendererLayoutSingleArea>,
] => [
	{
		...commandHeader(),
		type: CommandType.CREATE_MODULE,
		dto: {
			path: [SEND_NAME],
			content: { label: SEND_NAME, action: SEND_ACTION },
			providerName: ProviderName.MODULE,
		},
	},
	{
		...commandHeader(),
		type: CommandType.CREATE_RENDERER,
		dto: {
			path: [...MAIN_PATH, SEND_NAME],
			key: RENDERER_KEY_SEND_DATA,
			aliasMap: { [QUERY_NAME]: [QUERY_NAME], sendData: [SEND_NAME] } as AliasPathMap<RendererSendDataAlias>,
		},
		area: MAIN_AREA,
		weight,
	},
];
