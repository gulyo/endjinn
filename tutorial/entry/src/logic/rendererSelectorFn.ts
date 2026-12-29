import type { Alias, Engine, Renderer } from "@endjinn/interface";
import { initLogic as step1Logic } from "@tutorial/step001";
import { initLogic as step2Logic } from "@tutorial/step002";
import { initLogic as step3Logic } from "@tutorial/step003";
import { initLogic as step4Logic } from "@tutorial/step004";
import { initLogic as step5Logic } from "@tutorial/step005";
import { InvalidRendererAliasError } from "../error";
import type { ActiveStep } from "./ActiveStep";

const stepEngines: { [alias: Alias]: () => Engine } = {
	step1: () => step1Logic(),
	step2: () => step2Logic(),
	step3: () => step3Logic(),
	step4: () => step4Logic(),
	step5: () => step5Logic(),
};

let active: ActiveStep | undefined;

/**
 * Disposes an unused step: its Renderers first (they unsubscribe from the Modules), then its Renderables, then the
 * Engine itself. Deferred to a microtask, because the selector runs while the outlet renders and the old Renderer must
 * not be torn down in the middle of that render.
 * @param step
 */
const disposeStep = ({ engine }: ActiveStep): void => {
	queueMicrotask(() => {
		engine.renderers[Symbol.dispose]();
		engine.renderables[Symbol.dispose]();
		engine[Symbol.dispose]();
	});
};

/**
 * Returns the `main` Renderer of the step behind the alias.
 *
 * - A step's Engine is created only when its alias is requested for the first time.
 * - Requesting the alias of the active step returns the same Renderer - no new Engine is created (the function is called
 *   on every render of the outlet).
 * - Requesting another alias disposes the previously active step and creates the Engine of the new one.
 * @param alias
 */
export const rendererSelectorFn = (alias: Alias): Renderer => {
	if (active?.alias === alias) {
		return active.renderer;
	}
	const createEngine = stepEngines[alias] as (() => Engine) | undefined;
	if (!createEngine) {
		throw new InvalidRendererAliasError();
	}
	const engine = createEngine();
	const renderer = engine.getRenderer(["main"]);
	if (!renderer) {
		throw new InvalidRendererAliasError();
	}
	if (active) {
		disposeStep(active);
	}
	active = { alias, engine, renderer };
	return renderer;
};
