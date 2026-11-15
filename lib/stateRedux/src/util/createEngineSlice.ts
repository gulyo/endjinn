import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { createInitialState } from "./createInitialState";
import type { ReducerArg, ReducerUpdateArg } from "../interface";

/**
 * A primitive slice definition with minimal reducers, optimized for flat Module structure
 */
export const createEngineSlice = (name: string) =>
	createSlice({
		name,
		initialState: createInitialState(),
		reducers: {
			update: (state, { payload: { data, pUid } }: PayloadAction<ReducerUpdateArg>) => ({
				...state,
				[pUid]: {
					...state[pUid],
					...data,
				},
			}),
			delete: (state, { payload: { pUid } }: PayloadAction<ReducerArg>) => {
				const { [pUid]: _, ...newState } = state;
				return newState;
			},
		},
	});
