import { type ProvidableLibrary, ProviderName } from "@endjinn/interface";
import { addressProviderIdentical, DEFAULT_DOMAIN, DEFAULT_KEY } from "@endjinn/util";
import { createBlockBase, createEngineDefault } from "./block";
import { AreaDefault, createRendererBase } from "./render";
import { InstructorDefault } from "./control";
import { createTriggerDefault } from "./trigger";
import { registerCouriersConstructors, registerInterceptorsConstructors, registerProcessorsConstructors } from "./util";
import { ProvidableBase, ProvidersNotSetError } from "@endjinn/dependency-injection";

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

	const addressArea = override({
		address: {
			domain: domain ?? DEFAULT_DOMAIN,
			key: DEFAULT_KEY,
		},
		provider: ProviderName.AREA,
	});
	providers[ProviderName.AREA].register({ ...addressArea, constructorFn: AreaDefault });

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

	const addressRenderer = override({
		address: {
			domain: domain ?? DEFAULT_DOMAIN,
			key: DEFAULT_KEY,
		},
		provider: ProviderName.RENDERER,
	});
	providers[ProviderName.RENDERER].register({
		...addressRenderer,
		constructorFn: createRendererBase(baseClassTreeNode),
	});

	const addressTrigger = override({
		address: {
			domain: domain ?? DEFAULT_DOMAIN,
			key: DEFAULT_KEY,
		},
		provider: ProviderName.TRIGGER,
	});
	providers[ProviderName.TRIGGER].register({
		...addressTrigger,
		constructorFn: createTriggerDefault(baseClassTreeNode),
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
		constructorFn: createEngineDefault(ProvidableBase),
	});

	registerCouriersConstructors(args);
	registerInterceptorsConstructors(args);

	return registerProcessorsConstructors(args);
};
