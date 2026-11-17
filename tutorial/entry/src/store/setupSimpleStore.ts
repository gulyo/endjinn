import { configureStore } from "@reduxjs/toolkit";
import { createEngineSlice } from "@endjinn/state-redux";
import type { PUid } from "@endjinn/interface";

export const setupSimpleStore = (): void => {
	const sliceName: string = "engine";

	const slice = createEngineSlice({ name: sliceName });

	const store = configureStore({
		reducer: {
			[sliceName]: slice.reducer,
		},
		devTools: true,
	});

	store.dispatch(slice.actions.update({ pUid: "wweerr" as PUid, data: {} }));
};
