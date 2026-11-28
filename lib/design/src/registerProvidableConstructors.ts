import { type DTO_TYPE, type ProvidableLibrary, ProviderName } from "@endjinn/interface";
import { DEFAULT_DOMAIN, DEFAULT_KEY } from "@endjinn/util";
import { Design } from "./Design";

export const registerProvidableConstructors: ProvidableLibrary["registerProvidableConstructors"] = ({
	domain,
	providers,
	addressProviderOverride,
}) => {
	const generatorFn = (dto: Design[typeof DTO_TYPE]) => new Design(dto);
	const address = addressProviderOverride?.({
		address: {
			domain: domain ?? DEFAULT_DOMAIN,
			key: DEFAULT_KEY,
		},
		provider: ProviderName.THEME,
	}) || {
		domain: domain ?? DEFAULT_DOMAIN,
		key: DEFAULT_KEY,
	};

	providers[ProviderName.THEME].register({
		...address,
		generatorFn,
	});

	return 1;
};
