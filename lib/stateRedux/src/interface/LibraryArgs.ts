import type { Store } from "redux";
import { createEngineSlice } from "../util";

/**
 * Library level arguments provided by the consumer
 */
export interface LibraryArgs {
	/**
	 * Name of the slice in the Store
	 */
	name?: string;

	/**
	 * An optional callback that injects the created slice into an existing Store.
	 * The Store must be returned, so the library can use `dispatch` and `getState`.
	 *
	 * Was this property unset, this library will create its own private Store instance.
	 */
	sliceInjectorFn?: (slice: ReturnType<typeof createEngineSlice>) => Store;
}
