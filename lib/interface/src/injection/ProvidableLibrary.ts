import type { AllProviders } from "./AllProviders";
import type { ProviderKey } from "./ProviderKey";
import type { AddressProviderOverride } from "./AddressProviderOverride";

/**
 * To load libraries (e.g.: extensions or device/framework specific implementations), all Providable Libraries must
 * implement this interface.
 * (Provided the project usees the official loading mechanism. Build-time includes might bypass this.)
 */
export interface ProvidableLibrary<TLibraryArgs = unknown> {
	/**
	 * Entry point for the loader, or for registering Providable constructors manually.
	 *
	 * Returns the (possibly extended) args as a `Parameters` tuple, so the result can be
	 * spread straight into the next `registerProvidableConstructors` call — making the
	 * registration functions chainable. The returned value differs from the input only if
	 * this function changed something (e.g. it created the `providers` member).
	 * @param args
	 */
	registerProvidableConstructors: (
		args: RegisterProvidableConstructorsArgs<TLibraryArgs>,
	) => RegisterProvidableConstructorsArgs<TLibraryArgs>;
}

export interface RegisterProvidableConstructorsArgs<TLibraryArgs = unknown> {
	/**
	 * Optional override for domains / keys used inside the ProvidableLibrary.
	 */
	addressProviderOverride?: AddressProviderOverride;

	/**
	 * Specifies the domain in which the Providable constructors should be registered.
	 *
	 * Uses the default domain as fallback.
	 */
	domain?: ProviderKey;
	/**
	 * Slot for optional extra arguments used specifically by the loaded library.
	 */
	libraryArgs?: TLibraryArgs;
	/**
	 * A fully set up set of Providers - constructors will be registered into this.
	 *
	 * Optional so that a bootstrap library (e.g. `@endjinn/dependency-injection`) can
	 * create it and hand it on down the chain. Functions that rely on it must guard
	 * against it being absent.
	 */
	providers?: AllProviders;
}
