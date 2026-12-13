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
import { KeyRendererEssential } from "@endjinn/kit-renderer-essential-react";

const engine = initEntry();

engine.instruct([
	{
		...commandHeader(),
		type: CommandType.CREATE_MODULE,
		dto: {
			path: ["mainOutlet"],
			content: { activeRenderer: "someRenderer" },
			providerName: ProviderName.MODULE,
		},
	} satisfies CommandCreateModuleDto<ModuleOutletPayload>,
	{
		...commandHeader(),
		type: CommandType.UPDATE_RENDERABLE,
		path: ["mainOutlet"],
		payload: { rendererLabelMap: { someRenderer: "Home" } },
	} satisfies CommandUpdateRenderableDto<ModuleOutletPayload>,
	{
		...commandHeader(),
		type: CommandType.CREATE_RENDERER,
		dto: {
			path: ["main"],
			key: KeyRendererEssential.OUTLET,
			aliasMap: { outlet: ["mainOutlet"] },
		},
	} satisfies CommandCreateRendererDto,
	{
		...commandHeader(),
		type: CommandType.UPDATE_RENDERABLE,
		path: ["mainOutlet"],
		payload: { activeRenderer: "Another Renderer" },
	} satisfies CommandUpdateRenderableDto<ModuleOutletPayload>,
]);

renderRoot({ elementId: "root", engine });
