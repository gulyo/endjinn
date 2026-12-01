import { type ProvidableLibrary, ProviderName } from "@endjinn/interface";
import { DEFAULT_DOMAIN, DEFAULT_KEY } from "@endjinn/util";
import { SourceRxJs } from "./SourceRxJs";

export const registerProvidableConstructors: ProvidableLibrary["registerProvidableConstructors"] = ({
	domain,
	providers,
}) => {
	const generatorFn = SourceRxJs;
	providers[ProviderName.SOURCE].register({
		domain: domain ?? DEFAULT_DOMAIN,
		key: DEFAULT_KEY,
		constructorFn: generatorFn,
	});

	return 1;
};
