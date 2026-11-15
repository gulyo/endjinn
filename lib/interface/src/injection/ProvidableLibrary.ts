import type { AllProviders } from "./AllProviders";

/**
 * To load libraries (e.g.: extensions or device/framework specific implementations), all Providable Libraries must
 * implement this interface.
 * (Provided the project usees the official loading mechanism. Build-time includes might bypass this.)
 */
export interface ProvidableLibrary {
	/**
	 * Entry point for the loader
	 * @param providers
	 */
	registerProvidableConstructors(providers: AllProviders): void;
}
