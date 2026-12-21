import {
	AreaDisplayFormat,
	type CommandCreateModuleDto,
	type CommandCreateRendererDto,
	CommandType,
	type Engine,
	ProviderName,
} from "@endjinn/interface";
import { commandHeader, DEFAULT_RENDERER_WEIGHT } from "@endjinn/util";
import {
	KeyModuleEssential,
	type ModuleLayoutPayload,
	type ModuleMarkdownPayload,
} from "@endjinn/kit-module-essential";
import {
	KeyRendererEssential,
	type RendererLayoutSingleAlias,
	type RendererLayoutSingleArea,
	type RendererMarkdownAlias,
} from "@endjinn/kit-renderer-essential-react";
import { initEngine } from "./initEngine";
import { MarkdownStreamer } from "./MarkdownStreamer";
import stream from "./resource/stream.md?raw";

/**
 * `LogicLibrary.initLogic` of this step: returns the passed Engine, or creates one. It sets up a `layoutSingle` Layout
 * ("main") holding one `markdown` Renderer bound to a `ModuleMarkdown`, and streams `resource/stream.md` into it chunk
 * by chunk. The step is standalone: it uses nothing from other steps. The Renderer types the text onto the screen and fades the new words in.
 * @param engine
 */
export const initLogic = (engine?: Engine): Engine => {
	const engineActual = initEngine(engine);

	engineActual.instruct([
		{
			...commandHeader(),
			type: CommandType.CREATE_MODULE,
			dto: {
				path: ["layout"],
				content: { main: { displayFormat: AreaDisplayFormat.COLUMN } },
				providerName: ProviderName.MODULE,
			},
		} satisfies CommandCreateModuleDto<ModuleLayoutPayload<RendererLayoutSingleArea>>,
		{
			...commandHeader(),
			type: CommandType.CREATE_RENDERER,
			dto: {
				path: ["main"],
				key: KeyRendererEssential.LAYOUT_SINGLE,
				aliasMap: { layout: ["layout"] },
			},
		} satisfies CommandCreateRendererDto<RendererLayoutSingleAlias, RendererLayoutSingleArea>,
		{
			...commandHeader(),
			type: CommandType.CREATE_MODULE,
			dto: {
				path: ["stream"],
				key: KeyModuleEssential.MARKDOWN,
				content: { primitive: "" },
				providerName: ProviderName.MODULE,
			},
		} satisfies CommandCreateModuleDto<ModuleMarkdownPayload>,
		{
			...commandHeader(),
			type: CommandType.CREATE_RENDERER,
			dto: {
				path: ["main", "stream"],
				key: KeyRendererEssential.MARKDOWN,
				aliasMap: { markdown: ["stream"] },
			},
			area: "main",
			weight: DEFAULT_RENDERER_WEIGHT,
		} satisfies CommandCreateRendererDto<RendererMarkdownAlias, RendererLayoutSingleArea>,
	]);

	const streamer = new MarkdownStreamer({ engine: engineActual, path: ["stream"], source: stream });
	streamer.start();
	engineActual.addDisposeHandler(() => {
		streamer.stop();
	});

	void engineActual.ready();

	return engineActual;
};
