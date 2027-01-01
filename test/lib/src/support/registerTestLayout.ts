import { type AllProviders, ProviderName } from "@endjinn/interface";
import { DEFAULT_DOMAIN, DEFAULT_KEY } from "@endjinn/util";
import { createTestLayout } from "./createTestLayout";
import { TEST_LAYOUT_KEY } from "./testLayout.constant";

/**
 * Registers the dummy Layout under `TEST_LAYOUT_KEY`, on top of the default Renderer (register the Engine first).
 */
export const registerTestLayout = (providers: AllProviders): void => {
	const provider = providers[ProviderName.RENDERER];
	const baseClass = provider.resolve({ domain: DEFAULT_DOMAIN, key: DEFAULT_KEY });
	provider.register({ domain: DEFAULT_DOMAIN, key: TEST_LAYOUT_KEY, constructorFn: createTestLayout(baseClass) });
};
