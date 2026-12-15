import type { Alias, Engine, Renderer } from "@endjinn/interface";
import { initLogic as step1Logic } from "@tutorial/step001";
import { InvalidRendererAliasError } from "../error";

const stepEngines: { [alias: Alias]: () => Engine } = {
	step1: () => step1Logic(),
};

export const rendererSelectorFn = (alias: Alias): Renderer => {
	const r = stepEngines[alias]().getRenderer(["main"]);
	if (!r) {
		throw new InvalidRendererAliasError();
	}
	return r;
};
