import { registerProvidableConstructors as registerSource } from "@endjinn/communication-rxjs";
import { registerProvidableConstructors as registerNetwork } from "@endjinn/courier-network";
import { ProvidersNotSetError, registerProvidableConstructors as registerDI } from "@endjinn/dependency-injection";
import { registerProvidableConstructors as registerEngine } from "@endjinn/engine";
import type { AllProviders } from "@endjinn/interface";

/**
 * Builds a fresh, fully registered set of Providers: dependency injection, RxJS Source, Engine (incl. its Processors
 * and Couriers) and the network Couriers. Every call returns an independent container.
 */
export const createTestProviders = (): AllProviders => {
	const args = registerDI({});
	if (!args.providers) {
		throw new ProvidersNotSetError();
	}
	registerSource(args);
	registerEngine(args);
	registerNetwork(args);
	return args.providers;
};
