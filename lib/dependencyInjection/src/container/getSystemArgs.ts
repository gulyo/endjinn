import {
	type Engine,
	type EngineDto,
	ProviderName,
	type ProviderRegisterArg,
	type SystemArgs,
} from "@endjinn/interface";
import { getAllProviders } from "./getAllProviders";

type GetSystemArgsArgs =
	| undefined
	| {
			engineConstructor: ProviderRegisterArg<Engine>;
			engineDto: EngineDto;
	  };

/**
 * Factory for getting default SystemArgs shipped with the project.
 */
export const getSystemArgs = (args: GetSystemArgsArgs): SystemArgs => {
	const containerProvider = getAllProviders();
	let engine: Engine | undefined;

	if (args) {
		const { engineConstructor, engineDto: dto } = args;
		containerProvider[ProviderName.ENGINE].register(engineConstructor);
		const { domain, key } = engineConstructor;
		engine = containerProvider[ProviderName.ENGINE].provide({ domain, key, dto });
	}

	return { containerProvider, engine };
};
