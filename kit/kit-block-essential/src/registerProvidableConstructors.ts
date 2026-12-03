import { type ProvidableLibrary } from "@endjinn/interface";

/**
 * Entry point for the loader, or for manually registering the kit's `Block`
 * constructors into a fully set up set of providers.
 *
 * No `Block` implementations are provided yet — each concrete `Block` added
 * to this kit will be registered here under `ProviderName.BLOCK` (e.g.
 * subclasses of the `createBlockBase` / `createEngineDefault` base classes
 * from `@endjinn/engine`).
 *
 * @param args
 */
export const registerProvidableConstructors: ProvidableLibrary["registerProvidableConstructors"] = (args) => {
	return args;
};
