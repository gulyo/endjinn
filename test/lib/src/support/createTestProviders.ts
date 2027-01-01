import { registerProvidableConstructors as registerSource } from "@endjinn/communication-rxjs";
import { registerProvidableConstructors as registerNetwork } from "@endjinn/courier-network";
import { ProvidersNotSetError, registerProvidableConstructors as registerDI } from "@endjinn/dependency-injection";
import { registerProvidableConstructors as registerEngine } from "@endjinn/engine";
import type { AllProviders } from "@endjinn/interface";
import { registerTestLayout } from "./registerTestLayout";

/**
 * Builds a fresh, fully registered set of Providers: dependency injection, RxJS Source, Engine (incl. its Processors
 * and Couriers) the network Couriers and the dummy test Layout. Every call returns an independent container.
 */
export const createTestProviders = (): AllProviders => {
	const args = registerDI({});
	if (!args.providers) {
		throw new ProvidersNotSetError();
	}
	registerSource(args);
	registerEngine(args);
	registerNetwork(args);
	registerTestLayout(args.providers);
	return args.providers;
};
