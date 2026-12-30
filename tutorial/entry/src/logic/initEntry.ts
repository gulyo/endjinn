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
import type { LibraryArgs } from "@endjinn/kit-renderer-essential-react";
import { registerProvidableConstructors as registerProvidableConstructorsRendererReact } from "@endjinn/kit-renderer-essential-react";
import { ProviderName } from "@endjinn/interface";
import { rendererSelectorFn } from "./rendererSelectorFn";

export const initEntry = () => {
	const args = registerProvidableConstructorsDI({});
	if (!args.providers) {
		throw new ProvidersNotSetError();
	}
	const providers = args.providers;

	registerProvidableConstructorsDesign(args);

	registerProvidableConstructorsSource(args);
	registerProvidableConstructorsRedux({ ...args, libraryArgs: { name: "@tutorial/entry" } });
	registerProvidableConstructorsEngine(args);
	registerProvidableConstructorsRendererReact({ ...args, libraryArgs: { rendererSelectorFn } satisfies LibraryArgs });

	const engine = providers[ProviderName.ENGINE].provide({
		dto: {
			instructor: { processorContainer: getDefaultProcessorList({ debug: true }) },
			couriers: {},
			renderables: {},
			renderers: {},
			triggers: {},
		},
	});
	const providerCourier = providers[ProviderName.COURIER];
	engine.addCourier(providerCourier.provide({ dto: {}, key: KeyCourier.DEBUG }));
	engine.addCourier(providerCourier.provide({ dto: {}, key: KeyCourier.DIRECT }));

	return engine;
};
