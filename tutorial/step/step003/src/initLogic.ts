import {
	AreaDisplayFormat,
	type CommandCreateModuleDto,
	type CommandCreateRendererDto,
	CommandType,
	type Engine,
	ProviderName,
} from "@endjinn/interface";
import { commandHeader } from "@endjinn/util";
import type { ModuleLayoutPayload } from "@endjinn/kit-module-essential";
import {
	KeyRendererEssential,
	type RendererLayoutSingleAlias,
	type RendererLayoutSingleArea,
} from "@endjinn/kit-renderer-essential-react";
import { initEngine } from "./initEngine";
import { createDataRelay } from "./createDataRelay";
import { createInputCommands } from "./createInputCommands";
import { INPUT_DEMO_ENTRIES } from "./inputDemo.constant";

/**
 * `LogicLibrary.initLogic` of this step: returns the passed Engine, or creates one. It sets up a `layoutSingle` Layout
 * ("main") holding a column of `input` Renderers - text, email, number, range, date, colour, checkbox, read-only -
 * each bound to a `ModuleInput`, and a `text` Renderer under each, bound to the same Module. Typing into an input
 * updates its Module (`UPDATE_RENDERABLE`), and the echo below it follows. The step is standalone: it uses nothing
 * from other steps.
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
		...INPUT_DEMO_ENTRIES.flatMap((entry, index) => createInputCommands(entry, index)),
	]);
	createDataRelay(engineActual);

	return engineActual;
};
