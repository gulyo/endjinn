import type { ProvidableConstructor } from "./ProvidableConstructor";
import type { Providable } from "./Providable";
import type { ProviderKey } from "./ProviderKey";

/**
 * A Providable class instance factory.
 */
export interface Provider<
	TItem extends Providable,
	TConstructorArgs extends object | undefined = undefined,
> extends Providable {
	register(_: { key: ProviderKey; constructorFn?: ProvidableConstructor<TItem, TConstructorArgs> }): void;

	provide(_: { key: ProviderKey; args?: TConstructorArgs }): TItem;
}
