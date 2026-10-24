/**
 * Instance creator function for a Providable class.
 */
export interface ProvidableConstructor<TItem extends object, TConstructorArgs extends object | undefined = undefined> {
	(params: TConstructorArgs): TItem;
}
