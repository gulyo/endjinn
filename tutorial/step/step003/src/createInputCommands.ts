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
	type RendererLayoutSingleArea,
	type RendererTextAlias,
} from "@endjinn/kit-renderer-essential-react";
import type { InputDemoEntry } from "./InputDemoEntry";

/**
 * Commands that create the Module of one demo input, the `input` Renderer editing it, and a `text` Renderer bound to
 * the very same Module that echoes its current value - so every change made in the input is visible next to it.
 * @param entry
 * @param index position in the Layout
 */
export const createInputCommands = (
	{ name, content }: InputDemoEntry,
	index: number,
): [
	CommandCreateModuleDto<ModuleInputPayload>,
	CommandCreateRendererDto<RendererInputAlias, RendererLayoutSingleArea>,
	CommandCreateRendererDto<RendererTextAlias, RendererLayoutSingleArea>,
] => {
	const weight = DEFAULT_RENDERER_WEIGHT + index * 2;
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
			area: "main",
			weight,
		},
		{
			...commandHeader(),
			type: CommandType.CREATE_RENDERER,
			dto: { path: ["main", `${name}Echo`], key: KeyRendererEssential.TEXT, aliasMap: { text: [name] } },
			area: "main",
			weight: weight + 1,
		},
	];
};
