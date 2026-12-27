import {
	type AliasPathMap,
	type CommandCreateModuleDto,
	type CommandCreateRendererDto,
	CommandType,
	ProviderName,
} from "@endjinn/interface";
import { commandHeader, DEFAULT_RENDERER_WEIGHT } from "@endjinn/util";
import type { ModuleSendDataPayload } from "@endjinn/kit-module-essential";
import {
	KeyRendererEssential,
	type RendererLayoutDualArea,
	type RendererSendDataAlias,
} from "@endjinn/kit-renderer-essential-react";
import type { InputDemoEntry } from "./InputDemoEntry";
import { SEND_DATA_ACTION, SEND_DATA_LABEL, SEND_DATA_MODULE_PATH, SEND_DATA_RENDERER_PATH } from "./sendData.constant";

/**
 * Commands that create the `ModuleSendData` Module and the `sendData` Renderer (below the inputs in the `primary`
 * Area). Besides `sendData`, the Renderer is bound to the Module of every input (alias = input name): those are the
 * Modules whose data a click transmits.
 * @param entries the inputs whose data is sent
 */
export const createSendDataCommands = (
	entries: readonly InputDemoEntry[],
): [
	CommandCreateModuleDto<ModuleSendDataPayload>,
	CommandCreateRendererDto<RendererSendDataAlias, RendererLayoutDualArea>,
] => {
	const aliasMap = {
		...Object.fromEntries(entries.map(({ name }) => [name, [name]])),
		sendData: SEND_DATA_MODULE_PATH,
	} as AliasPathMap<RendererSendDataAlias>;
	return [
		{
			...commandHeader(),
			type: CommandType.CREATE_MODULE,
			dto: {
				path: SEND_DATA_MODULE_PATH,
				content: { label: SEND_DATA_LABEL, action: SEND_DATA_ACTION },
				providerName: ProviderName.MODULE,
			},
		},
		{
			...commandHeader(),
			type: CommandType.CREATE_RENDERER,
			dto: { path: SEND_DATA_RENDERER_PATH, key: KeyRendererEssential.SEND_DATA, aliasMap },
			area: "primary",
			weight: DEFAULT_RENDERER_WEIGHT + entries.length,
		},
	];
};
