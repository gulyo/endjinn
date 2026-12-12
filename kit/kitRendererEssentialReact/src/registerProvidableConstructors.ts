import { type ProvidableLibrary, ProviderName } from "@endjinn/interface";
import { addressProviderIdentical, DEFAULT_KEY } from "@endjinn/util";
import { ProvidersNotSetError } from "./error";
import { KeyRendererEssential } from "./enumerable";
import { createRendererOutlet } from "./renderer";

/**
 * Entry point for the loader, or for manually registering the kit's React `Renderer`
 * constructors into a fully set up set of providers.
 *
 * No `Renderer` implementations are provided yet — each concrete implementation added
 * to this kit will be registered here.
 *
 * @param args
 */
export const registerProvidableConstructors: ProvidableLibrary["registerProvidableConstructors"] = (args) => {
	const { domain, providers, addressProviderOverride } = args;

	if (!providers) {
		throw new ProvidersNotSetError();
	}

	const override = addressProviderOverride ?? addressProviderIdentical;
	const provider = providers[ProviderName.RENDERER];
	const baseRenderer = provider.resolve(
		override({
			provider: ProviderName.RENDERER,
			address: { domain, key: DEFAULT_KEY },
		}),
	);

	const addressOutlet = override({
		provider: ProviderName.RENDERER,
		address: { domain, key: KeyRendererEssential.OUTLET },
	});
	provider.register({ ...addressOutlet, constructorFn: createRendererOutlet(baseRenderer) });

	return args;
};
