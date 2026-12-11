import { type ProvidableLibrary } from "@endjinn/interface";

/**
 * Entry point for the loader, or for manually registering the kit's React `Renderable`
 * constructors into a fully set up set of providers.
 *
 * No `Renderable` implementations are provided yet — each concrete implementation added
 * to this kit will be registered here.
 *
 * @param args
 */
export const registerProvidableConstructors: ProvidableLibrary["registerProvidableConstructors"] = (args) => {
	return args;
};
