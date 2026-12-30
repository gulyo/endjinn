import {
	type Alias,
	type CommandPurgeRendererDto,
	type CommandUpdateRenderableDto,
	CommandType,
	type PathTree,
} from "@endjinn/interface";
import type { ModuleOutletPayload } from "@endjinn/kit-module-essential";
import { commandHeader } from "@endjinn/util";

/**
 * Commands that delete one Renderer of an outlet: the purge of the Renderer (its Modules and so the Renderer itself),
 * then the update of the outlet Module that drops the label of the Renderer (an update replaces the whole
 * `rendererLabelMap`) and, when it was the active one, clears `activeRenderer`.
 * @param alias alias of the Renderer to delete
 * @param rendererPath path of the Renderer to delete
 * @param outletPath path of the outlet Module
 * @param outlet current payload of the outlet Module
 */
export const createOutletDeleteCommands = ({
	alias,
	outlet,
	outletPath,
	rendererPath,
}: {
	alias: Alias;
	outlet: ModuleOutletPayload;
	outletPath: PathTree;
	rendererPath: PathTree;
}): [CommandPurgeRendererDto, CommandUpdateRenderableDto<ModuleOutletPayload>] => {
	const { [alias]: _removed, ...rendererLabelMap } = outlet.rendererLabelMap ?? {};
	return [
		{ ...commandHeader(), type: CommandType.PURGE_RENDERER, path: rendererPath },
		{
			...commandHeader(),
			type: CommandType.UPDATE_RENDERABLE,
			path: outletPath,
			payload: {
				rendererLabelMap,
				...(outlet.activeRenderer === alias ? { activeRenderer: undefined } : {}),
			},
		},
	];
};
