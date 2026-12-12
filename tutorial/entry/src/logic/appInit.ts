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
import { registerProvidableConstructors as registerProvidableConstructorsRendererReact } from "@endjinn/kit-renderer-essential-react";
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
	registerProvidableConstructorsRendererReact(args);

	return providers[ProviderName.ENGINE].provide({
		dto: {
			instructor: { processorContainer: getDefaultProcessorList({ debug: true }) },
			renderables: {},
			renderers: {},
		},
	});
};
