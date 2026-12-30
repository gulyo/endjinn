import "./style";
import { entryEngine as engine } from "./logic";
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
			rendererLabelMap: {
				step1: "Step 1 - Simple values",
				step2: "Step 2 - Streamed Markdown",
				step3: "Step 3 - Input fields",
				step4: "Step 4 - Send data",
				step5: "Step 5 - Back-end",
			},
			rendererReadOnlyMap: { step1: true, step2: true, step3: true, step4: true, step5: true },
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
void engine.ready();
