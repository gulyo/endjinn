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
	 * Entry point for the loader, or for registering Providable constructors manually
	 * @param _
	 */
	registerProvidableConstructors: (args: RegisterProvidableConstructorsArgs<TLibraryArgs>) => unknown;
}

interface RegisterProvidableConstructorsArgs<TLibraryArgs = unknown> {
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
	 * A fully set up set of Providers -  constructors will be registered into this.
	 */
	providers: AllProviders;
}
