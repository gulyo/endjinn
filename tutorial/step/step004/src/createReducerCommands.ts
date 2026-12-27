import {
	type CommandCreateModuleDto,
	type CommandCreateRendererDto,
	CommandType,
	ProviderName,
} from "@endjinn/interface";
import { commandHeader, DEFAULT_RENDERER_WEIGHT } from "@endjinn/util";
import type { ModuleMarkdownPayload } from "@endjinn/kit-module-essential";
import {
	KeyRendererEssential,
	type RendererLayoutDualArea,
	type RendererMarkdownAlias,
} from "@endjinn/kit-renderer-essential-react";
import {
	DATA_LABEL,
	DATA_MODULE_PATH,
	DATA_RENDERER_PATH,
	SYS_LABEL,
	SYS_MODULE_PATH,
	SYS_RENDERER_PATH,
} from "./reducer.constant";

/**
 * Commands that create the two Module / `markdown` Renderer pairs the Reducer writes into: the sysRenderer (system
 * information) and the dataRenderer (collected data). Both have `fadingDisabled`, as their text is replaced whole on
 * every Message, not streamed.
 * Both Renderers join the `secondary` Area of the Layout.
 * @param weight weight of the sysRenderer in the Area; the dataRenderer follows it
 */
export const createReducerCommands = (
	weight: number = DEFAULT_RENDERER_WEIGHT,
): (
	| CommandCreateModuleDto<ModuleMarkdownPayload>
	| CommandCreateRendererDto<RendererMarkdownAlias, RendererLayoutDualArea>
)[] => {
	const pairs = [
		{ modulePath: SYS_MODULE_PATH, rendererPath: SYS_RENDERER_PATH, label: SYS_LABEL },
		{ modulePath: DATA_MODULE_PATH, rendererPath: DATA_RENDERER_PATH, label: DATA_LABEL },
	];
	return pairs.flatMap(({ modulePath, rendererPath, label }, index) => [
		{
			...commandHeader(),
			type: CommandType.CREATE_MODULE,
			dto: {
				path: modulePath,
				content: { label, primitive: "", fadingDisabled: true },
				providerName: ProviderName.MODULE,
			},
		} satisfies CommandCreateModuleDto<ModuleMarkdownPayload>,
		{
			...commandHeader(),
			type: CommandType.CREATE_RENDERER,
			dto: { path: rendererPath, key: KeyRendererEssential.MARKDOWN, aliasMap: { markdown: modulePath } },
			area: "secondary",
			weight: weight + index,
		} satisfies CommandCreateRendererDto<RendererMarkdownAlias, RendererLayoutDualArea>,
	]);
};
