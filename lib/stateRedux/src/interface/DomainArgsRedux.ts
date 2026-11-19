import type { ReducerUpdateArg } from "./ReducerUpdateArg";
import type { ActionCreatorWithPayload } from "@reduxjs/toolkit";
import type { ReducerArg } from "./ReducerArg";
import type { Store } from "redux";
import type { DomainArgs } from "@endjinn/interface";

export interface DomainArgsRedux extends DomainArgs {
	/**
	 * Delete action for removing a Module from the store
	 */
	delete: ActionCreatorWithPayload<ReducerArg, `${string}/delete`>;

	/**
	 * Redux store providing `dispatch` and `getStore`
	 */
	store: Store;

	/**
	 * Update action to update the content of a module in a Store
	 */
	update: ActionCreatorWithPayload<ReducerUpdateArg, `${string}/update`>;
}
