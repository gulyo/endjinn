import type { ExtenderConstructor } from "./ExtenderConstructor";

/**
 * The concept of an extender is to loosely implement multi-inheriting.
 *
 * For example: An existing class (like Map<string, number>) would be useful with some extra functionality, but it also
 * should be a Providable.
 *
 * The solution is to "extend" the map class with the ProvidableBase by returning a nameless class from an extender
 * function.
 */
export interface Extender<TExtension extends object> {
	<TOrig extends object = object, TBase extends ExtenderConstructor<TOrig> = ExtenderConstructor<TOrig>>(
		Base: TBase,
	): TBase & ExtenderConstructor<TExtension>;
}
