import type { ProvidableConstructor } from "./ProvidableConstructor";

/**
 * A Providable class instance factory.
 */
export interface Provider<TItem extends object, TConstructorArgs extends object | undefined = undefined> {
	Register(args: { key: string; constructorFn?: ProvidableConstructor<TItem, TConstructorArgs> }): void;

	Provide(args: { key: string; args?: TConstructorArgs }): TItem;
}
