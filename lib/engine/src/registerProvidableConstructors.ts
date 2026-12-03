import { type ProvidableLibrary, ProviderName } from "@endjinn/interface";
import { addressProviderIdentical, DEFAULT_DOMAIN, DEFAULT_KEY } from "@endjinn/util";
import { createBlockBase, createEngineDefault } from "./block";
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

	const addressTreeNode = override({
		address: {
			domain: domain ?? DEFAULT_DOMAIN,
			key: DEFAULT_KEY,
		},
		provider: ProviderName.TREE_NODE,
	});
	const baseClassTreeNode = providers[ProviderName.TREE_NODE].resolve(addressTreeNode);

	const addressBlock = override({
		address: {
			domain: domain ?? DEFAULT_DOMAIN,
			key: DEFAULT_KEY,
		},
		provider: ProviderName.BLOCK,
	});
	providers[ProviderName.BLOCK].register({
		...addressBlock,
		constructorFn: createBlockBase(baseClassTreeNode),
	});
	const baseClassBlock = providers[ProviderName.BLOCK].resolve(addressBlock);

	const addressEngine = override({
		address: {
			domain: domain ?? DEFAULT_DOMAIN,
			key: DEFAULT_KEY,
		},
		provider: ProviderName.ENGINE,
	});
	providers[ProviderName.ENGINE].register({
		...addressEngine,
		constructorFn: createEngineDefault(baseClassBlock),
	});

	return registerProcessorsConstructors(args);
};
