import { type ProvidableLibrary, ProviderName } from "@endjinn/interface";
import { addressProviderIdentical, DEFAULT_KEY } from "@endjinn/util";
import { ProvidersNotSetError } from "./error";
import { KeyRendererEssential } from "./enumerable";
import {
	createLayoutReactBase,
	createRendererImage,
	createRendererInput,
	createRendererLayoutDual,
	createRendererLayoutSingle,
	createRendererMarkdown,
	createRendererOutlet,
	createRendererReactBase,
	createRendererSendData,
	createRendererText,
	createRendererToast,
} from "./renderer";
import type { DomainArgsReact, LibraryArgs } from "./interface";
import type {
	RendererLayoutDualAlias,
	RendererLayoutDualArea,
	RendererLayoutSingleAlias,
	RendererLayoutSingleArea,
} from "./renderer";

/**
 * Entry point for the loader, or for manually registering the kit's React `Renderer`
 * constructors into a fully set up set of providers.
 *
 * Registers every Renderer of the kit under its `KeyRendererEssential` key.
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

	const addressImage = override({
		provider: ProviderName.RENDERER,
		address: { domain, key: KeyRendererEssential.IMAGE },
	});
	provider.register({
		...addressImage,
		constructorFn: createRendererImage(createRendererReactBase(baseRenderer)),
	});

	const addressInput = override({
		provider: ProviderName.RENDERER,
		address: { domain, key: KeyRendererEssential.INPUT },
	});
	provider.register({
		...addressInput,
		constructorFn: createRendererInput(createRendererReactBase(baseRenderer)),
	});

	const addressLayoutDual = override({
		provider: ProviderName.RENDERER,
		address: { domain, key: KeyRendererEssential.LAYOUT_DUAL },
	});
	provider.register({
		...addressLayoutDual,
		constructorFn: createRendererLayoutDual(
			createLayoutReactBase<RendererLayoutDualAlias, RendererLayoutDualArea>(createRendererReactBase(baseRenderer)),
		),
	});

	const addressLayoutSingle = override({
		provider: ProviderName.RENDERER,
		address: { domain, key: KeyRendererEssential.LAYOUT_SINGLE },
	});
	provider.register({
		...addressLayoutSingle,
		constructorFn: createRendererLayoutSingle(
			createLayoutReactBase<RendererLayoutSingleAlias, RendererLayoutSingleArea>(createRendererReactBase(baseRenderer)),
		),
	});

	const addressMarkdown = override({
		provider: ProviderName.RENDERER,
		address: { domain, key: KeyRendererEssential.MARKDOWN },
	});
	provider.register({
		...addressMarkdown,
		constructorFn: createRendererMarkdown(createRendererReactBase(baseRenderer)),
	});

	const addressOutlet = override({
		provider: ProviderName.RENDERER,
		address: { domain, key: KeyRendererEssential.OUTLET },
	});
	provider.register({
		...addressOutlet,
		constructorFn: createRendererOutlet(createRendererReactBase(baseRenderer)),
	});

	const addressSendData = override({
		provider: ProviderName.RENDERER,
		address: { domain, key: KeyRendererEssential.SEND_DATA },
	});
	provider.register({
		...addressSendData,
		constructorFn: createRendererSendData(createRendererReactBase(baseRenderer)),
	});

	const addressText = override({
		provider: ProviderName.RENDERER,
		address: { domain, key: KeyRendererEssential.TEXT },
	});
	provider.register({
		...addressText,
		constructorFn: createRendererText(createRendererReactBase(baseRenderer)),
	});

	const addressToast = override({
		provider: ProviderName.RENDERER,
		address: { domain, key: KeyRendererEssential.TOAST },
	});
	provider.register({
		...addressToast,
		constructorFn: createRendererToast(createRendererReactBase(baseRenderer)),
	});

	return args;
};
