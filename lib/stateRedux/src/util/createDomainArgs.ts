import type { DomainArgsRedux, FullState, LibraryArgs } from "../interface";
import type { createEngineSlice } from "./createEngineSlice";
import { configureStore } from "@reduxjs/toolkit";
import type { AddressProviderOverride } from "@endjinn/interface";

interface CreateDomainArgsArgs extends LibraryArgs {
	/**
	 * An override for the inner AddressProviders
	 */
	addressProviderOverride?: AddressProviderOverride;
	name: string;
	slice: ReturnType<typeof createEngineSlice>;
}

export const createDomainArgs = ({
	name,
	slice,
	sliceInjectorFn,
	addressProviderOverride,
}: CreateDomainArgsArgs): DomainArgsRedux => {
	const store =
		sliceInjectorFn?.(slice) ??
		configureStore({
			reducer: {
				[name]: slice.reducer,
			},
			devTools: true,
		});

	const selectorRoot = (state: FullState) => state[name];

	return {
		update: slice.actions.update,
		delete: slice.actions.delete,
		selectorRoot,
		store,
		addressProviderOverride,
	};
};
