import { type ProvidableLibrary } from "@endjinn/interface";

/**
 * Entry point for the loader, or for manually registering the kit's `Module`
 * constructors into a fully set up set of providers.
 *
 * No `Module` implementations are provided yet — each concrete `Module` added
 * to this kit will be registered here under `ProviderName.MODULE` (e.g.
 * subclasses of the `ModuleDefault` base class from
 * `@endjinn/dependency-injection`).
 *
 * @param args
 */
export const registerProvidableConstructors: ProvidableLibrary["registerProvidableConstructors"] = (args) => {
	return args.providers;
};
