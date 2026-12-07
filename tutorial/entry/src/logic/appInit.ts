import {
	ProvidersNotSetError,
	registerProvidableConstructors as registerProvidableConstructorsDI,
} from "@endjinn/dependency-injection";
import { registerProvidableConstructors as registerProvidableConstructorsSource } from "@endjinn/communication-rxjs";
import { registerProvidableConstructors as registerProvidableConstructorsRedux } from "@endjinn/state-redux";
import { registerProvidableConstructors as registerProvidableConstructorsDesign } from "@endjinn/design";
import {
	getDefaultProcessorList,
	registerProvidableConstructors as registerProvidableConstructorsEngine,
} from "@endjinn/engine";
import { changeThemeInit } from "../presentation";
import { ProviderName } from "@endjinn/interface";

export const appInit = () => {
	const args = registerProvidableConstructorsDI({});
	if (!args.providers) {
		throw new ProvidersNotSetError();
	}
	const providers = args.providers;

	registerProvidableConstructorsDesign(args);

	registerProvidableConstructorsSource(args);
	registerProvidableConstructorsRedux({ ...args, libraryArgs: { name: "engine" } });
	registerProvidableConstructorsEngine(args);

	changeThemeInit(providers);

	const engine = providers[ProviderName.ENGINE].provide({
		dto: {
			path: ["engine"],
			instructor: { processorContainer: getDefaultProcessorList({ debug: false }) },
			buckets: {},
		},
	});

	return engine;
};
