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
import {
	MAIN_AREA,
	QUERY_NAME,
	QUERY_PATH,
	RENDERER_KEY_SEND_DATA,
	RESULTS_NAME,
	RESULTS_PATH,
	SEND_ACTION,
	SEND_NAME,
	SEND_PATH,
} from "./reducer.constant";

/**
 * Commands that create the `Send` button: its `ModuleSendData` and the `sendData` Renderer in the `main` Layout. The
 * Renderer is bound to the Modules of the `Query` input and the `results` Outlet, so a click transmits their data (the
 * Reducer needs the labels of the existing galleries to extend them).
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
			path: SEND_PATH,
			content: { label: SEND_NAME, action: SEND_ACTION },
			providerName: ProviderName.MODULE,
		},
	},
	{
		...commandHeader(),
		type: CommandType.CREATE_RENDERER,
		dto: {
			path: SEND_PATH,
			key: RENDERER_KEY_SEND_DATA,
			aliasMap: {
				[QUERY_NAME]: QUERY_PATH,
				[RESULTS_NAME]: RESULTS_PATH,
				sendData: SEND_PATH,
			} as AliasPathMap<RendererSendDataAlias>,
		},
		area: MAIN_AREA,
		weight,
	},
];
