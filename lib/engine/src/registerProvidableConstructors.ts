import { type DTO_TYPE, type Engine, type Instructor, type ProvidableLibrary, ProviderName } from "@endjinn/interface";
import { DEFAULT_DOMAIN, DEFAULT_KEY } from "@endjinn/util";
import { EngineDefault } from "./block";
import { InstructorDefault } from "./control/InstructorDefault";
import { registerProcessorsConstructors } from "./util";
import { addressProviderIdentical } from "@endjinn/dependency-injection";

export const registerProvidableConstructors: ProvidableLibrary["registerProvidableConstructors"] = (args) => {
	const { domain, providers, addressProviderOverride } = args;

	const override = addressProviderOverride ?? addressProviderIdentical;

	const generatorFnInstructor = (dto: Instructor[typeof DTO_TYPE]) => new InstructorDefault(dto);

	const addressInstructor = override({
		address: {
			domain: domain ?? DEFAULT_DOMAIN,
			key: DEFAULT_KEY,
		},
		provider: ProviderName.ENGINE,
	});
	providers[ProviderName.INSTRUCTOR].register({
		...addressInstructor,
		generatorFn: generatorFnInstructor,
	});

	const generatorFnEngine = (dto: Engine[typeof DTO_TYPE]) => new EngineDefault(dto);

	const addressEngine = override({
		address: {
			domain: domain ?? DEFAULT_DOMAIN,
			key: DEFAULT_KEY,
		},
		provider: ProviderName.ENGINE,
	});
	providers[ProviderName.ENGINE].register({
		...addressEngine,
		generatorFn: generatorFnEngine,
	});

	registerProcessorsConstructors(args);
};
