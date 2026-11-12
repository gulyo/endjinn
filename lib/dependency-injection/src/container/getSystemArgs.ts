// import {
// 	type BLOCK_LABEL,
// 	type Engine,
// 	type EngineDto,
// 	ProviderName,
// 	type ProviderRegisterArg,
// 	type SystemArgs,
// } from "@endjinn/interface";
// import { getAllProviders } from "./getAllProviders";
//
// const SYSTEM_ARGS: SystemArgs | undefined;
//
// /**
//  * Singleton factory for getting default SystemArgs shipped with the project.
//  */
// export const getSystemArgs = ({ engineConstructor }: { engineConstructor?: ProviderRegisterArg }) => {
// 	if (SYSTEM_ARGS) {
// 		return SYSTEM_ARGS;
// 	}
//
// 	const providerContainer = getAllProviders();
// 	let engine: Engine | undefined;
//
// 	if (engineConstructor) {
// 		providerContainer[ProviderName.ENGINE].register(engineConstructor);
// 		const { domain, key } = engineConstructor;
// 		const dto = {
// 			blockContainer: [],
// 			blockModuleMap: {},
// 			itemContainer: [],
// 			path: ["engine"],
// 			domain,
// 			key,
// 			layouts: [],
// 			pUid: undefined,
// 		};
// 		engine = providerContainer[ProviderName.ENGINE].provide({ domain, key, dto });
// 	}
// };
