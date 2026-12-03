import type { ProvidableLibrary } from "@endjinn/interface";
import { getAllProviders } from "./container";

/**
 * Bootstrap entry point for the dependency injection framework.
 *
 * Unlike the other Providable Libraries, this one does not rely on the `providers`
 * member of its args — it creates it. It builds the fully set up provider container
 * (via `getAllProviders()`) and hands the args on down the chain with `providers` set,
 * so the next `registerProvidableConstructors` in the chain can register into it.
 *
 * @param args
 */
export const registerProvidableConstructors: ProvidableLibrary["registerProvidableConstructors"] = (args) => {
	const providers = getAllProviders();

	return { ...args, providers };
};
