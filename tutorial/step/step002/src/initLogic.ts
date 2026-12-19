import {
	type CommandCreateModuleDto,
	type CommandCreateRendererDto,
	CommandType,
	type Engine,
	ProviderName,
} from "@endjinn/interface";
import { commandHeader, DEFAULT_RENDERER_WEIGHT } from "@endjinn/util";
import { KeyModuleEssential, type ModuleMarkdownPayload } from "@endjinn/kit-module-essential";
import {
	KeyRendererEssential,
	type RendererLayoutSingleArea,
	type RendererMarkdownAlias,
} from "@endjinn/kit-renderer-essential-react";
import { initLogic as initLogicStep001 } from "@tutorial/step001";
import { MarkdownStreamer } from "./MarkdownStreamer";
import stream from "./resource/stream.md?raw";

const STREAM_OFFSET = 40;

/**
 * `LogicLibrary.initLogic` of this step: applies step 001 on the passed Engine (or on a new one), then adds a
 * `markdown` Renderer bound to a `ModuleMarkdown` below the `main` Layout, and streams `resource/stream.md` into it
 * chunk by chunk. The Renderer types the text onto the screen and fades the new words in.
 * @param engine
 */
export const initLogic = (engine?: Engine): Engine => {
	const engineActual = initLogicStep001(engine);

	engineActual.instruct([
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
			weight: DEFAULT_RENDERER_WEIGHT + STREAM_OFFSET,
		} satisfies CommandCreateRendererDto<RendererMarkdownAlias, RendererLayoutSingleArea>,
	]);

	new MarkdownStreamer({ engine: engineActual, path: ["stream"], source: stream }).start();

	return engineActual;
};
