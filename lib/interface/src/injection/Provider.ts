import type { Providable } from "./Providable";
import type { ProviderRegisterArg } from "./ProviderRegisterArg";
import type { ProviderProvideArg } from "./ProviderProvideArg";
import { type DTO_TYPE } from "../branding";
import type { ProviderDto } from "./ProviderDto";
import type { ProviderKey } from "./ProviderKey";
import type { AddressProvider } from "./AddressProvider";
import type { ProvidableConstructor } from "./ProvidableConstructor";

/**
 * A Providable class instance factory.
 */
export interface Provider<TItem extends Providable> {
	readonly [DTO_TYPE]: ProviderDto;

	/**
	 * Provides a new or the singleton instance of the Providable class associated with the `key`.
	 * Undefined `key` will use the default key of the Provider.
	 * @param _
	 */
	provide(_: ProviderProvideArg<TItem>): TItem;

	/**
	 * Registers a new Providable class instance factory.
	 * Undefined `key` will use the default key of the Provider.
	 * @param _
	 */
	register(_: ProviderRegisterArg<TItem>): void;

	/**
	 * Registers a new Providable class instance factory.
	 * Undefined `key` will use the default key of the Provider.
	 * Duplicate registration is safeguarded
	 * @param _
	 */
	registerGuarded(_: ProviderRegisterArg<TItem>): void;

	/**
	 * Returns a registered constructor function.
	 * This makes possible to extend classes registered in providers.
	 *
	 * @param address
	 */
	resolve(address: AddressProvider): ProvidableConstructor<TItem[typeof DTO_TYPE]>;

	/**
	 * Providers can set domain specific args on provided instances.
	 *
	 * Use-case example: redux based Module-s will need a `dispatch` function.
	 * @param _
	 */
	setDomainSpecificArgs(_: { domain?: ProviderKey; args: unknown }): void;
}
