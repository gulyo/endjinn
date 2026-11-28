import { type DTO_TYPE, type Engine, type Instructor, type ProvidableLibrary, ProviderName } from "@endjinn/interface";
import { DEFAULT_DOMAIN, DEFAULT_KEY } from "@endjinn/util";
import { EngineDefault } from "./block";
import { InstructorDefault } from "./control/InstructorDefault";

export const registerProvidableConstructors: ProvidableLibrary["registerProvidableConstructors"] = ({
	domain,
	providers,
	addressProviderOverride,
}) => {
	const generatorFnInstructor = (dto: Instructor[typeof DTO_TYPE]) => new InstructorDefault(dto);

	const addressInstructor = addressProviderOverride?.({
		address: {
			domain: domain ?? DEFAULT_DOMAIN,
			key: DEFAULT_KEY,
		},
		provider: ProviderName.ENGINE,
	}) || {
		domain: domain ?? DEFAULT_DOMAIN,
		key: DEFAULT_KEY,
	};
	providers[ProviderName.INSTRUCTOR].register({
		...addressInstructor,
		generatorFn: generatorFnInstructor,
	});

	const generatorFnEngine = (dto: Engine[typeof DTO_TYPE]) => new EngineDefault(dto);

	const addressEngine = addressProviderOverride?.({
		address: {
			domain: domain ?? DEFAULT_DOMAIN,
			key: DEFAULT_KEY,
		},
		provider: ProviderName.ENGINE,
	}) || {
		domain: domain ?? DEFAULT_DOMAIN,
		key: DEFAULT_KEY,
	};
	providers[ProviderName.ENGINE].register({
		...addressEngine,
		generatorFn: generatorFnEngine,
	});

	return 1;
};
