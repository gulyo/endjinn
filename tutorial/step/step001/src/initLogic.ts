import {
	AreaDisplayFormat,
	type CommandCreateModuleDto,
	type CommandCreateRendererDto,
	CommandType,
	type Engine,
	ProviderName,
} from "@endjinn/interface";
import { initEngine } from "./initEngine";
import jokes from "./resource/jokes.md?raw";
import { commandHeader, DEFAULT_RENDERER_WEIGHT } from "@endjinn/util";
import type { ModuleImagePayload, ModuleLayoutPayload, ModulePrimitivePayload } from "@endjinn/kit-module-essential";
import {
	KeyRendererEssential,
	type RendererImageAlias,
	type RendererLayoutSingleAlias,
	type RendererLayoutSingleArea,
	type RendererMarkdownAlias,
	type RendererTextAlias,
} from "@endjinn/kit-renderer-essential-react";

const GREETING_OFFSET = 10;
const IMAGE_OFFSET = 20;
const JOKES_OFFSET = 30;
const YODA_URL = "https://lumiere-a.akamaihd.net/v1/images/Yoda-Retina_2a7ecc26.jpeg";

/**
 * `LogicLibrary.initLogic` of this step: returns the passed Engine, or creates one. It sets up one `layoutSingle` Layout ("main") that displays text, image and markdown Renderers.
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
				path: ["hello"],
				content: { primitive: "Hello World" },
				providerName: ProviderName.MODULE,
			},
		} satisfies CommandCreateModuleDto<ModulePrimitivePayload>,
		{
			...commandHeader(),
			type: CommandType.CREATE_RENDERER,
			dto: {
				path: ["main", "hello"],
				key: KeyRendererEssential.TEXT,
				aliasMap: { text: ["hello"] },
			},
			area: "main",
		} satisfies CommandCreateRendererDto<RendererTextAlias, RendererLayoutSingleArea>,
		{
			...commandHeader(),
			type: CommandType.CREATE_MODULE,
			dto: {
				path: ["greeting"],
				content: { primitive: "How do you do kind Sir?" },
				providerName: ProviderName.MODULE,
			},
		} satisfies CommandCreateModuleDto<ModulePrimitivePayload>,
		{
			...commandHeader(),
			type: CommandType.CREATE_RENDERER,
			dto: {
				path: ["main", "greeting"],
				key: KeyRendererEssential.TEXT,
				aliasMap: { text: ["greeting"] },
			},
			area: "main",
			weight: DEFAULT_RENDERER_WEIGHT + GREETING_OFFSET,
		} satisfies CommandCreateRendererDto<RendererTextAlias, RendererLayoutSingleArea>,
		{
			...commandHeader(),
			type: CommandType.CREATE_MODULE,
			dto: {
				path: ["yoda"],
				content: {
					url: YODA_URL,
					alt: "Master Yoda (sculpt by Lawrence Noble, CC BY 2.0)",
					objectFit: "contain",
					height: 256,
				},
				providerName: ProviderName.MODULE,
			},
		} satisfies CommandCreateModuleDto<ModuleImagePayload>,
		{
			...commandHeader(),
			type: CommandType.CREATE_RENDERER,
			dto: {
				path: ["main", "yoda"],
				key: KeyRendererEssential.IMAGE,
				aliasMap: { image: ["yoda"] },
			},
			area: "main",
			weight: DEFAULT_RENDERER_WEIGHT + IMAGE_OFFSET,
		} satisfies CommandCreateRendererDto<RendererImageAlias, RendererLayoutSingleArea>,
		{
			...commandHeader(),
			type: CommandType.CREATE_MODULE,
			dto: {
				path: ["jokes"],
				content: { primitive: jokes },
				providerName: ProviderName.MODULE,
			},
		} satisfies CommandCreateModuleDto<ModulePrimitivePayload>,
		{
			...commandHeader(),
			type: CommandType.CREATE_RENDERER,
			dto: {
				path: ["main", "jokes"],
				key: KeyRendererEssential.MARKDOWN,
				aliasMap: { markdown: ["jokes"] },
			},
			area: "main",
			weight: DEFAULT_RENDERER_WEIGHT + JOKES_OFFSET,
		} satisfies CommandCreateRendererDto<RendererMarkdownAlias, RendererLayoutSingleArea>,
	]);

	void engineActual.ready();

	return engineActual;
};
