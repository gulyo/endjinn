import type { AllProviders } from "./AllProviders";
import { DEFAULT_DOMAIN, DEFAULT_KEY, generatePUid, ProviderName } from "@endjinn/util";
import { ProviderEngine } from "../provider/ProviderEngine";
import type { ProviderDto } from "@endjinn/interface";

const DEFAULT_DTO: ProviderDto = { defaultKey: DEFAULT_KEY, defaultDomain: DEFAULT_DOMAIN };

export const getProviders: () => AllProviders = () =>
	Object.freeze({
		[ProviderName.BLOCK]: new ProviderEngine({ ...DEFAULT_DTO, pUid: generatePUid() }),
		[ProviderName.BUCKET]: new ProviderEngine({ ...DEFAULT_DTO, pUid: generatePUid() }),
		[ProviderName.ENGINE]: new ProviderEngine({ ...DEFAULT_DTO, pUid: generatePUid() }),
		[ProviderName.LAYOUT]: new ProviderEngine({ ...DEFAULT_DTO, pUid: generatePUid() }),
		[ProviderName.MANAGER_BLOCK]: new ProviderEngine({ ...DEFAULT_DTO, pUid: generatePUid() }),
		[ProviderName.MANAGER_LAYOUT]: new ProviderEngine({ ...DEFAULT_DTO, pUid: generatePUid() }),
		[ProviderName.SOURCE]: new ProviderEngine({ ...DEFAULT_DTO, pUid: generatePUid() }),
	});
