import { type DTO_TYPE, type ProvidableLibrary, ProviderName, type Source } from "@endjinn/interface";
import { DEFAULT_DOMAIN, DEFAULT_KEY } from "@endjinn/util";
import { SourceRxJs } from "./SourceRxJs";

export const registerProvidableConstructors: ProvidableLibrary["registerProvidableConstructors"] = ({
	domain,
	providers,
}) => {
	const generatorFn = (dto: Source[typeof DTO_TYPE]) => new SourceRxJs(dto);
	providers[ProviderName.SOURCE].register({
		domain: domain ?? DEFAULT_DOMAIN,
		key: DEFAULT_KEY,
		generatorFn,
	});

	return 1;
};
