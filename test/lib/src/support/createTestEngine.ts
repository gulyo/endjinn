import { getDefaultProcessorList } from "@endjinn/engine";
import { type Engine, ProviderName } from "@endjinn/interface";
import { createTestProviders } from "./createTestProviders";

/**
 * Creates an Engine with the default Processors and no Couriers, on fresh Providers.
 */
export const createTestEngine = (): Engine =>
	createTestProviders()[ProviderName.ENGINE].provide({
		dto: {
			instructor: { processorContainer: getDefaultProcessorList() },
			couriers: {},
			renderables: {},
			renderers: {},
			triggers: {},
		},
	});
