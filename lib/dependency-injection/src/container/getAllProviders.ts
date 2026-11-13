import { DEFAULT_DOMAIN, DEFAULT_KEY, generatePUid } from "@endjinn/util";
import { type ProviderDto, ProviderName } from "@endjinn/interface";
import { ProviderManager } from "../provider";
import { ContainerProvider } from "./ContainerProvider";

const DEFAULT_DTO: ProviderDto = { defaultKey: DEFAULT_KEY, defaultDomain: DEFAULT_DOMAIN };

/**
 * This is a singleton factory for setting up default Providers shipped with the project.
 *
 * This function leans heavily on the shipped implementations to make the initialization
 * of EnDjinn more comfortable. Feel free to write your own, in case you had special requirements on
 * Provider level.
 */
export const getAllProviders: () => ContainerProvider = () => {
	const containerProvider = new ContainerProvider();

	containerProvider.set(ProviderName.MANAGER, new ProviderManager({ ...DEFAULT_DTO, pUid: generatePUid() }));

	return containerProvider;
};
