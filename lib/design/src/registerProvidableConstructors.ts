import { type ProvidableLibrary, ProviderName } from "@endjinn/interface";
import { addressProviderIdentical, DEFAULT_DOMAIN } from "@endjinn/util";
import { ProvidersNotSetError } from "@endjinn/dependency-injection";
import { ThemeConsole, ThemeDark, ThemeHappy, ThemeLight } from "./theme";

export const registerProvidableConstructors: ProvidableLibrary["registerProvidableConstructors"] = (args) => {
	const { domain, providers, addressProviderOverride } = args;

	if (!providers) {
		throw new ProvidersNotSetError();
	}

	const override = addressProviderOverride ?? addressProviderIdentical;

	const addressConsole = override({
		address: {
			domain: domain ?? DEFAULT_DOMAIN,
			key: "console",
		},
		provider: ProviderName.THEME,
	});

	providers[ProviderName.THEME].register({
		...addressConsole,
		constructorFn: ThemeConsole,
	});

	const addressDark = override({
		address: {
			domain: domain ?? DEFAULT_DOMAIN,
			key: "dark",
		},
		provider: ProviderName.THEME,
	});

	providers[ProviderName.THEME].register({
		...addressDark,
		constructorFn: ThemeDark,
	});

	const addressHappy = override({
		address: {
			domain: domain ?? DEFAULT_DOMAIN,
			key: "happy",
		},
		provider: ProviderName.THEME,
	});

	providers[ProviderName.THEME].register({
		...addressHappy,
		constructorFn: ThemeHappy,
	});

	const addressLight = override({
		address: {
			domain: domain ?? DEFAULT_DOMAIN,
			key: "light",
		},
		provider: ProviderName.THEME,
	});

	providers[ProviderName.THEME].register({
		...addressLight,
		constructorFn: ThemeLight,
	});

	return args;
};
