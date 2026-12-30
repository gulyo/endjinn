import {
	ProvidersNotSetError,
	registerProvidableConstructors as registerProvidableConstructorsDI,
} from "@endjinn/dependency-injection";
import { registerProvidableConstructors as registerProvidableConstructorsSource } from "@endjinn/communication-rxjs";
import { registerProvidableConstructors as registerProvidableConstructorsRedux } from "@endjinn/state-redux";
import { registerProvidableConstructors as registerProvidableConstructorsDesign } from "@endjinn/design";
import {
	getDefaultProcessorList,
	KeyCourier,
	registerProvidableConstructors as registerProvidableConstructorsEngine,
} from "@endjinn/engine";
import { registerProvidableConstructors as registerProvidableConstructorsModuleEssential } from "@endjinn/kit-module-essential";
import {
	type LibraryArgs,
	registerProvidableConstructors as registerProvidableConstructorsRendererReact,
} from "@endjinn/kit-renderer-essential-react";
import { registerProvidableConstructors as registerProvidableConstructorsTriggerEssential } from "@endjinn/kit-trigger-essential";
import { type Engine, ProviderName } from "@endjinn/interface";

/**
 * Creates the Engine, with every library of step 003 registered.
 * @param engine When set, it is returned immediately and unchanged (the very same instance).
 */
export const initEngine = (engine?: Engine): Engine => {
	if (engine) {
		return engine;
	}

	const args = registerProvidableConstructorsDI({});
	if (!args.providers) {
		throw new ProvidersNotSetError();
	}
	const providers = args.providers;

	registerProvidableConstructorsDesign(args);

	registerProvidableConstructorsSource(args);
	registerProvidableConstructorsRedux({ ...args, libraryArgs: { name: "@tutorial/step003" } });
	registerProvidableConstructorsModuleEssential(args);
	registerProvidableConstructorsEngine(args);
	registerProvidableConstructorsTriggerEssential(args);
	registerProvidableConstructorsRendererReact({ ...args, libraryArgs: {} satisfies LibraryArgs });

	const created = providers[ProviderName.ENGINE].provide({
		dto: {
			instructor: { processorContainer: getDefaultProcessorList({ debug: true }) },
			couriers: {},
			renderables: {},
			renderers: {},
			triggers: {},
		},
	});
	const providerCourier = providers[ProviderName.COURIER];
	created.addCourier(providerCourier.provide({ dto: {}, key: KeyCourier.DEBUG }));
	created.addCourier(providerCourier.provide({ dto: { key: KeyCourier.DIRECT }, key: KeyCourier.DIRECT }));

	return created;
};
