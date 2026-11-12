import { DEFAULT_DOMAIN, DEFAULT_KEY, generatePUid } from "@endjinn/util";
import { ProviderEngine } from "../provider";
import { type AllProviders, type ProviderDto, ProviderName } from "@endjinn/interface";

const DEFAULT_DTO: ProviderDto = { defaultKey: DEFAULT_KEY, defaultDomain: DEFAULT_DOMAIN };

/**
 * This is a singleton factory for setting up default Providers shipped with the project.
 */
export const getAllProviders: () => AllProviders = () => {
	// const manager = new ProviderBase();

	const container: Partial<AllProviders> = {
		[ProviderName.BLOCK]: new ProviderEngine({ ...DEFAULT_DTO, pUid: generatePUid() }),
		[ProviderName.BUCKET]: new ProviderEngine({ ...DEFAULT_DTO, pUid: generatePUid() }),
		[ProviderName.ENGINE]: new ProviderEngine({ ...DEFAULT_DTO, pUid: generatePUid() }),
		[ProviderName.LAYOUT]: new ProviderEngine({ ...DEFAULT_DTO, pUid: generatePUid() }),
		[ProviderName.MODULE]: new ProviderEngine({ ...DEFAULT_DTO, pUid: generatePUid() }),
		[ProviderName.SOURCE]: new ProviderEngine({ ...DEFAULT_DTO, pUid: generatePUid() }),
	};

	return container as AllProviders;
};
