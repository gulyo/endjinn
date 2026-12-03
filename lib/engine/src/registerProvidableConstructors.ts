import { type ProvidableLibrary, ProviderName } from "@endjinn/interface";
import { addressProviderIdentical, DEFAULT_DOMAIN, DEFAULT_KEY } from "@endjinn/util";
import { EngineDefault } from "./block";
import { InstructorDefault } from "./control";
import { registerProcessorsConstructors } from "./util";
import { ProvidersNotSetError } from "@endjinn/dependency-injection";

export const registerProvidableConstructors: ProvidableLibrary["registerProvidableConstructors"] = (args) => {
	const { domain, providers, addressProviderOverride } = args;

	if (!providers) {
		throw new ProvidersNotSetError();
	}

	const override = addressProviderOverride ?? addressProviderIdentical;

	const addressInstructor = override({
		address: {
			domain: domain ?? DEFAULT_DOMAIN,
			key: DEFAULT_KEY,
		},
		provider: ProviderName.ENGINE,
	});
	providers[ProviderName.INSTRUCTOR].register({
		...addressInstructor,
		constructorFn: InstructorDefault,
	});

	const addressEngine = override({
		address: {
			domain: domain ?? DEFAULT_DOMAIN,
			key: DEFAULT_KEY,
		},
		provider: ProviderName.ENGINE,
	});
	providers[ProviderName.ENGINE].register({
		...addressEngine,
		constructorFn: EngineDefault,
	});

	return registerProcessorsConstructors(args);
};
