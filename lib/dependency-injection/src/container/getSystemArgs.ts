import { type Engine, type EngineDto, ProviderName, type ProviderRegisterArg } from "@endjinn/interface";
import { getAllProviders } from "./getAllProviders";

/**
 * Factory for getting default SystemArgs shipped with the project.
 */
export const getSystemArgs = ({ engineConstructor }: { engineConstructor?: ProviderRegisterArg }) => {
	const providerContainer = getAllProviders();
	let engine: Engine | undefined;

	if (engineConstructor) {
		providerContainer[ProviderName.ENGINE].register(engineConstructor);
		const { domain, key } = engineConstructor;
		const dto: EngineDto = {
			blockModuleMap: {},
			itemContainer: [],
			path: ["engine"],
			domain,
			key,
			layouts: [],
		};
		engine = providerContainer[ProviderName.ENGINE].provide({ domain, key, dto });
	}

	return { providerContainer, engine };
};
