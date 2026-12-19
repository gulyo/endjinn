import type { Alias, Engine, Renderer } from "@endjinn/interface";
import { initLogic as step1Logic } from "@tutorial/step001";
import { initLogic as step2Logic } from "@tutorial/step002";
import { InvalidRendererAliasError } from "../error";

const stepEngines: { [alias: Alias]: () => Engine } = {
	step1: () => step1Logic(),
	step2: () => step2Logic(),
};

const renderers = new Map<Alias, Renderer>();

/**
 * Returns the `main` Renderer of the step behind the alias. A step's Engine is created once per alias: the function is
 * called on every render of the outlet, and a second Engine would run the step's logic (e.g. the Markdown stream) a
 * second time on top of the shared store.
 *
 * @param alias
 */
export const rendererSelectorFn = (alias: Alias): Renderer => {
	const cached = renderers.get(alias);
	if (cached) {
		return cached;
	}
	const r = stepEngines[alias]().getRenderer(["main"]);
	if (!r) {
		throw new InvalidRendererAliasError();
	}
	renderers.set(alias, r);
	return r;
};
