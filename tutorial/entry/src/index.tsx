import "./style";
import { initEntry } from "./logic";
import { renderRoot } from "./presentation";
import {
	type CommandCreateModuleDto,
	type CommandCreateRendererDto,
	CommandType,
	type CommandUpdateRenderableDto,
	ProviderName,
} from "@endjinn/interface";
import { commandHeader } from "@endjinn/util";
import type { ModuleOutletPayload } from "@endjinn/kit-module-essential";
import { KeyRendererEssential, type RendererOutletAlias } from "@endjinn/kit-renderer-essential-react";

const engine = initEntry();

engine.instruct([
	{
		...commandHeader(),
		type: CommandType.CREATE_MODULE,
		dto: {
			path: ["mainOutlet"],
			content: { activeRenderer: "step1" },
			providerName: ProviderName.MODULE,
		},
	} satisfies CommandCreateModuleDto<ModuleOutletPayload>,
	{
		...commandHeader(),
		type: CommandType.UPDATE_RENDERABLE,
		path: ["mainOutlet"],
		payload: {
			rendererLabelMap: { step1: "Step 1 - Simple values", step2: "Step 2 - Streamed Markdown" },
			useRendererSelector: true,
		},
	} satisfies CommandUpdateRenderableDto<ModuleOutletPayload>,
	{
		...commandHeader(),
		type: CommandType.CREATE_RENDERER,
		dto: {
			path: ["main"],
			key: KeyRendererEssential.OUTLET,
			aliasMap: { outlet: ["mainOutlet"] },
		},
	} satisfies CommandCreateRendererDto<RendererOutletAlias>,
]);

renderRoot({ elementId: "root", engine });
