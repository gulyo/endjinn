import { type DTO_TYPE, type ProvidableLibrary, ProviderName } from "@endjinn/interface";
import { DEFAULT_DOMAIN, DEFAULT_KEY } from "@endjinn/util";
import { Design } from "./Design";

export const registerProvidableConstructors: ProvidableLibrary["registerProvidableConstructors"] = ({
	domain,
	providers,
}) => {
	const generatorFn = (dto: Design[typeof DTO_TYPE]) => new Design(dto);
	providers[ProviderName.DESIGN].register({
		domain: domain ?? DEFAULT_DOMAIN,
		key: DEFAULT_KEY,
		generatorFn,
	});

	return 1;
};
