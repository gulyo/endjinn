import type { DomainArgsRedux, FullState, LibraryArgs } from "../interface";
import { configureStore } from "@reduxjs/toolkit";
import { createEngineSlice } from "./createEngineSlice";
import { DEFAULT_SLICE_NAME, STORE_NAME_POSTFIX } from "./createDomainArgs.constant";
import type { AddressProviderOverride, Engine } from "@endjinn/interface";
import { disposeStore } from "./disposeStore";

export const createDomainArgs = ({
	name: nameCandidate,
	sliceInjectorFn,
	addressProviderOverride,
}: LibraryArgs & {
	addressProviderOverride?: AddressProviderOverride;
}): DomainArgsRedux => {
	const name = nameCandidate ?? DEFAULT_SLICE_NAME;
	const slice = createEngineSlice({ name });

	const injectedStore = sliceInjectorFn?.(slice);
	const store =
		injectedStore ??
		configureStore({
			reducer: {
				[name]: slice.reducer,
			},
			devTools: { name: `${name}${STORE_NAME_POSTFIX}` },
		});

	const onEngine = (engine: Engine) => {
		engine.addDisposeHandler(() => {
			store.dispatch(slice.actions.clear());
			if (!injectedStore) {
				disposeStore(store);
			}
		});
	};

	const selectorRoot = (state: FullState) => state[name];

	return {
		update: slice.actions.update,
		erase: slice.actions.erase,
		selectorRoot,
		store,
		addressProviderOverride,
		onEngine,
	};
};
