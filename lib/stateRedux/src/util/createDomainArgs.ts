import type { DomainArgs, LibraryArgs } from "../interface";
import type { createEngineSlice } from "./createEngineSlice";
import { configureStore } from "@reduxjs/toolkit";

interface CreateDomainArgs extends LibraryArgs {
	name: string;
	slice: ReturnType<typeof createEngineSlice>;
}

export const createDomainArgs = ({ name, slice, sliceInjectorFn }: CreateDomainArgs): DomainArgs => {
	const store =
		sliceInjectorFn?.(slice) ??
		configureStore({
			reducer: {
				[name]: slice.reducer,
			},
			devTools: true,
		});

	return {
		update: slice.actions.update,
		delete: slice.actions.delete,
		store,
	};
};
