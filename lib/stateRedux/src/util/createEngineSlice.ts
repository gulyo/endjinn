import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { createInitialState } from "./createInitialState";
import type { ReducerArg, ReducerUpdateArg } from "../interface";

interface CreateEngineSliceArgs {
	/**
	 * Name of the slice dedicated to the Engine
	 */
	name: string;
}

/**
 * A primitive slice definition with minimal reducers, optimized for flat Module structure
 */
export const createEngineSlice = ({ name }: CreateEngineSliceArgs) =>
	createSlice({
		name: name,
		initialState: createInitialState(),
		reducers: {
			update: (state, { payload: { data, pUid } }: PayloadAction<ReducerUpdateArg>) => ({
				...state,
				[pUid]: {
					...state[pUid],
					...data,
				},
			}),
			clear: () => createInitialState(),
			erase: (state, { payload: { pUid } }: PayloadAction<ReducerArg>) => {
				const { [pUid]: _, ...newState } = state;
				return newState;
			},
		},
	});
