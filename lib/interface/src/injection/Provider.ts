import type { Providable } from "./Providable";
import type { ProviderRegisterArg } from "./ProviderRegisterArg";
import type { ProviderProvideArg } from "./ProviderProvideArg";

/**
 * A Providable class instance factory.
 */
export interface Provider<
	TItem extends Providable,
	TConstructorArgs extends object | undefined = undefined,
> extends Providable {
	/**
	 * Provides a new or the singleton instance of the Providable class associated with the `key`.
	 * Undefined `key` will use the default key of the Provider.
	 * @param _
	 */
	provide(_: ProviderProvideArg<TConstructorArgs>): TItem;

	/**
	 * Registers a new Providable class instance factory.
	 * Undefined `key` will use the default key of the Provider.
	 * @param _
	 */
	register(_: ProviderRegisterArg<TItem, TConstructorArgs>): void;
}
