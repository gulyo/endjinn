import { type ProvidableLibrary, ProviderName } from "@endjinn/interface";
import { addressProviderIdentical, DEFAULT_KEY } from "@endjinn/util";
import { ProvidersNotSetError } from "./error";
import { KeyRendererEssential } from "./enumerable";
import { createRendererOutlet, createRendererReactBase, createRendererText } from "./renderer";
import type { LibraryArgs } from "./interface/LibraryArgs";
import type { DomainArgsReact } from "./interface";

/**
 * Entry point for the loader, or for manually registering the kit's React `Renderer`
 * constructors into a fully set up set of providers.
 *
 * No `Renderer` implementations are provided yet — each concrete implementation added
 * to this kit will be registered here.
 *
 * @param args
 */
export const registerProvidableConstructors: ProvidableLibrary<LibraryArgs>["registerProvidableConstructors"] = (
	args,
) => {
	const { domain, providers, addressProviderOverride, libraryArgs } = args;

	if (!providers) {
		throw new ProvidersNotSetError();
	}

	const override = addressProviderOverride ?? addressProviderIdentical;
	const provider = providers[ProviderName.RENDERER];
	provider.setDomainSpecificArgs({
		domain: override({ address: { domain }, provider: ProviderName.RENDERER }).domain,
		args: libraryArgs,
	} satisfies { domain?: string; args?: DomainArgsReact });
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
	provider.register({
		...addressOutlet,
		constructorFn: createRendererOutlet(createRendererReactBase(baseRenderer)),
	});

	const addressText = override({
		provider: ProviderName.RENDERER,
		address: { domain, key: KeyRendererEssential.TEXT },
	});
	provider.register({
		...addressText,
		constructorFn: createRendererText(createRendererReactBase(baseRenderer)),
	});

	return args;
};
