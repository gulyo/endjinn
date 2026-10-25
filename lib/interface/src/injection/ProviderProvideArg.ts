import type { ProviderAddress } from "./ProviderAddress";

/**
 * Arguments for requesting a new or singleton instance from a Provider.
 */
export interface ProviderProvideArg<TConstructorArgs extends object | undefined = undefined> extends ProviderAddress {
	/**
	 * Arguments of the generator function
	 */
	args?: TConstructorArgs;
}
