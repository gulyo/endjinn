import {
	ProvidersNotSetError,
	registerProvidableConstructors as registerProvidableConstructorsDI,
} from "@endjinn/dependency-injection";
import { registerProvidableConstructors as registerProvidableConstructorsSource } from "@endjinn/communication-rxjs";
import {
	type CourierNetworkDto,
	KeyCourierNetwork,
	registerProvidableConstructors as registerProvidableConstructorsCourierNetwork,
} from "@endjinn/courier-network";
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
import { type Engine, ProviderName } from "@endjinn/interface";
import { BACK_ENDPOINT } from "./back.constant";

/**
 * Creates the Engine, with every library of this step registered. Besides the `DEBUG` and `DIRECT` Couriers it gets an
 * HTTP Courier that POSTs every Message to `back005`.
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
	registerProvidableConstructorsRedux({ ...args, libraryArgs: { name: "@tutorial/step005" } });
	registerProvidableConstructorsModuleEssential(args);
	registerProvidableConstructorsEngine(args);
	registerProvidableConstructorsCourierNetwork(args);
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
	created.addCourier(providerCourier.provide({ dto: {}, key: KeyCourier.DIRECT }));
	const dtoBack: CourierNetworkDto = { url: BACK_ENDPOINT };
	created.addCourier(providerCourier.provide({ dto: dtoBack, key: KeyCourierNetwork.HTTP }));

	return created;
};
