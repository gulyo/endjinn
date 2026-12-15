import {
	type CommandCreateModuleDto,
	type CommandCreateRendererDto,
	CommandType,
	type Engine,
	ProviderName,
} from "@endjinn/interface";
import { initEngine } from "./initEngine";
import { commandHeader } from "@endjinn/util";
import type { ModulePrimitivePayload } from "@endjinn/kit-module-essential";
import { KeyRendererEssential, type RendererTextAlias } from "@endjinn/kit-renderer-essential-react";

/**
 * `LogicLibrary.initLogic` of this step: returns the passed Engine, or creates one. This step has no further logic.
 * @param engine
 */
export const initLogic = (engine?: Engine): Engine => {
	const engineActual = initEngine(engine);

	engineActual.instruct([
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
				path: ["main"],
				key: KeyRendererEssential.TEXT,
				aliasMap: { text: ["hello"] },
			},
		} satisfies CommandCreateRendererDto<RendererTextAlias>,
	]);

	return engineActual;
};
