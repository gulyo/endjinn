import type { DomainArgsRedux, FullState, LibraryArgs } from "../interface";
import { configureStore } from "@reduxjs/toolkit";
import { createEngineSlice } from "./createEngineSlice";
import { DEFAULT_SLICE_NAME } from "./createDomainArgs.constant";
import type { AddressProviderOverride } from "@endjinn/interface";

export const createDomainArgs = ({
	name: nameCandidate,
	sliceInjectorFn,
	addressProviderOverride,
}: LibraryArgs & {
	addressProviderOverride?: AddressProviderOverride;
}): DomainArgsRedux => {
	const name = nameCandidate ?? DEFAULT_SLICE_NAME;
	const slice = createEngineSlice({ name });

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
		erase: slice.actions.erase,
		selectorRoot,
		store,
		addressProviderOverride,
	};
};
