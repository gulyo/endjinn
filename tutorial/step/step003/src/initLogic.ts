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
import { createDataRelayCommand } from "./createDataRelayCommand";
import { createInputCommands } from "./createInputCommands";
import { INPUT_DEMO_ENTRIES } from "./inputDemo.constant";

/**
 * `LogicLibrary.initLogic` of this step: returns the passed Engine, or creates one. It sets up a `layoutDual` Layout
 * ("main", `primary` and `secondary` Areas in the golden ratio): the `primary` Area holds a column of `input` Renderers - text, email, number, range, date, colour, checkbox, read-only -
 * each bound to a `ModuleInput`, then two `markdown` Renderers (system information, collected data) fed by a
 * `Reducer` signed up to the `CourierDirect`. Typing into an input updates its Module (`UPDATE_RENDERABLE`). The step is standalone: it uses nothing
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
		...createReducerCommands(),
		createDataRelayCommand(),
	]);

	const courierDirect = engineActual.couriers.get(COURIER_ALIAS_DIRECT);
	if (courierDirect) {
		new Reducer(engineActual, courierDirect);
	}
	void engineActual.ready();

	return engineActual;
};
