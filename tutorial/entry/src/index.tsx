import "./style";
import { appInit } from "./logic";
import { renderRoot } from "./presentation";
import {
	type CommandCreateModuleDto,
	CommandType,
	type CommandUpdateRenderableDto,
	ProviderName,
} from "@endjinn/interface";
import { commandHeader } from "@endjinn/util";
import type { ModuleOutletPayload } from "@endjinn/kit-module-essential";

const engine = appInit();

engine.instruct([
	{
		...commandHeader(),
		type: CommandType.CREATE_MODULE,
		dto: {
			path: ["main"],
			content: { activeRenderer: "root" },
			providerName: ProviderName.MODULE,
		},
	} satisfies CommandCreateModuleDto<ModuleOutletPayload>,
	{
		...commandHeader(),
		type: CommandType.UPDATE_RENDERABLE,
		path: ["main"],
		payload: { rendererLabelMap: { root: "Home" } },
	} satisfies CommandUpdateRenderableDto<ModuleOutletPayload>,
]);

renderRoot({ elementId: "root", engine });
