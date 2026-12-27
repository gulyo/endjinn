import {
	type CommandCreateModuleDto,
	type CommandCreateRendererDto,
	CommandType,
	ProviderName,
} from "@endjinn/interface";
import { commandHeader, DEFAULT_RENDERER_WEIGHT } from "@endjinn/util";
import type { ModuleInputPayload } from "@endjinn/kit-module-essential";
import {
	KeyRendererEssential,
	type RendererInputAlias,
	type RendererLayoutDualArea,
} from "@endjinn/kit-renderer-essential-react";
import type { InputDemoEntry } from "./InputDemoEntry";

/**
 * Commands that create the Module of one demo input and the `input` Renderer editing it.
 * @param entry
 * @param index position in the Layout
 */
export const createInputCommands = (
	{ name, content }: InputDemoEntry,
	index: number,
): [
	CommandCreateModuleDto<ModuleInputPayload>,
	CommandCreateRendererDto<RendererInputAlias, RendererLayoutDualArea>,
] => {
	const weight = DEFAULT_RENDERER_WEIGHT + index;
	return [
		{
			...commandHeader(),
			type: CommandType.CREATE_MODULE,
			dto: { path: [name], content, providerName: ProviderName.MODULE },
		},
		{
			...commandHeader(),
			type: CommandType.CREATE_RENDERER,
			dto: { path: ["main", name], key: KeyRendererEssential.INPUT, aliasMap: { input: [name] } },
			area: "primary",
			weight,
		},
	];
};
