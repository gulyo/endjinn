import { ProviderName } from "@endjinn/util";
import { ReadOnlyObjectError } from "../error";
import type { AllProviders } from "./AllProviders";
import { getProviders } from "./getProviders";

/**
 * A container that makes accessing Providers more convenient.
 */
export class ProviderContainer extends Proxy<AllProviders> implements AllProviders {
	#providers = getProviders();

	public constructor(providers: AllProviders) {
		super(providers, {
			get: (_, key: ProviderName) => this.#providers[key],
			set: () => {
				throw new ReadOnlyObjectError();
			},
		});
		this.#providers = providers;
	}
}
