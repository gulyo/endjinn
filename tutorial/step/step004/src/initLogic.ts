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
	type RendererLayoutDualAlias,
	type RendererLayoutDualArea,
} from "@endjinn/kit-renderer-essential-react";
import { COURIER_ALIAS_DIRECT } from "./courier.constant";
import { initEngine } from "./initEngine";
import { createReducerCommands } from "./createReducerCommands";
import { Reducer } from "./Reducer";
import { createSendDataCommands } from "./createSendDataCommands";
import { createInputCommands } from "./createInputCommands";
import { INPUT_DEMO_ENTRIES } from "./inputDemo.constant";

/**
 * `LogicLibrary.initLogic` of this step: returns the passed Engine, or creates one. It sets up a `layoutDual` Layout
 * ("main", `primary` and `secondary` Areas in the golden ratio): the `primary` Area holds a column of three `input` Renderers (text, email, number), each bound to a
 * `ModuleInput`, and a `sendData` button that transmits their data in a `DATA` Message; the `secondary` Area holds two `markdown` Renderers (system information, collected data) fed by a
 * `Reducer` signed up to the `CourierDirect`. Typing updates a Module (`UPDATE_RENDERABLE`), clicking the button transmits. The step is standalone: it uses nothing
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
				content: {
					primary: { displayFormat: AreaDisplayFormat.COLUMN },
					secondary: { displayFormat: AreaDisplayFormat.COLUMN },
				},
				providerName: ProviderName.MODULE,
			},
		} satisfies CommandCreateModuleDto<ModuleLayoutPayload<RendererLayoutDualArea>>,
		{
			...commandHeader(),
			type: CommandType.CREATE_RENDERER,
			dto: {
				path: ["main"],
				key: KeyRendererEssential.LAYOUT_DUAL,
				aliasMap: { layout: ["layout"] },
			},
		} satisfies CommandCreateRendererDto<RendererLayoutDualAlias, RendererLayoutDualArea>,
		...INPUT_DEMO_ENTRIES.flatMap((entry, index) => createInputCommands(entry, index)),
		...createSendDataCommands(INPUT_DEMO_ENTRIES),
		...createReducerCommands(),
	]);

	const courierDirect = engineActual.couriers.get(COURIER_ALIAS_DIRECT);
	if (courierDirect) {
		new Reducer(engineActual, courierDirect);
	}
	void engineActual.ready();

	return engineActual;
};
