import {
	AreaDisplayFormat,
	type CommandCreateModuleDto,
	type CommandCreateRendererDto,
	CommandType,
	type Engine,
	ProviderName,
} from "@endjinn/interface";
import { commandHeader } from "@endjinn/util";
import { KeyModuleEssential, type ModuleLayoutPayload, type ModuleToastPayload } from "@endjinn/kit-module-essential";
import {
	KeyRendererEssential,
	type RendererLayoutSingleAlias,
	type RendererLayoutSingleArea,
	type RendererToastAlias,
} from "@endjinn/kit-renderer-essential-react";
import { initEngine } from "./initEngine";

/**
 * `LogicLibrary.initLogic` of this step: returns the passed Engine, or creates one. It sets up an empty `layoutSingle`
 * Layout ("main", with its Module at the same path: the Modules `back005` creates are its descendants, mirroring the Renderer tree); its content comes from `back005`: the Engine of the step has an HTTP Courier, so every Message it
 * transmits (starting with `SYSTEM_INIT`) is POSTed to `back005`, and the Commands it answers with (the `Query` input,
 * the `Send` button and the `results` Outlet) are executed by the Engine. It also holds the `toast` Renderer (and its `ModuleToast`) in `main`: `back005` shows the Toasts there, the first one when the client connects. The step is standalone: it uses nothing from other
 * steps.
 * @param engine
 */
export const initLogic = (engine?: Engine): Engine => {
	const engineActual = initEngine(engine);

	engineActual.instruct([
		{
			...commandHeader(),
			type: CommandType.CREATE_MODULE,
			dto: {
				path: ["main"],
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
				aliasMap: { layout: ["main"] },
			},
		} satisfies CommandCreateRendererDto<RendererLayoutSingleAlias, RendererLayoutSingleArea>,
		{
			...commandHeader(),
			type: CommandType.CREATE_MODULE,
			dto: {
				path: ["main", "toast"],
				key: KeyModuleEssential.TOAST,
				content: {},
				providerName: ProviderName.MODULE,
			},
		} satisfies CommandCreateModuleDto<ModuleToastPayload>,
		{
			...commandHeader(),
			type: CommandType.CREATE_RENDERER,
			dto: {
				path: ["main", "toast"],
				key: KeyRendererEssential.TOAST,
				aliasMap: { toast: ["main", "toast"] },
			},
			area: "main",
		} satisfies CommandCreateRendererDto<RendererToastAlias, RendererLayoutSingleArea>,
	]);

	void engineActual.ready();

	return engineActual;
};
