import type { ReducerUpdateArg } from "./ReducerUpdateArg";
import type { ActionCreatorWithPayload } from "@reduxjs/toolkit";
import type { ReducerArg } from "./ReducerArg";
import type { Store } from "redux";
import type { DomainArgs } from "@endjinn/interface";
import type { SelectorRoot } from "./SelectorRoot";

export interface DomainArgsRedux extends DomainArgs {
	/**
	 * Delete action for removing a Module from the store
	 */
	delete: ActionCreatorWithPayload<ReducerArg, `${string}/delete`>;

	/**
	 * Selector for the Engine slice state
	 */
	selectorRoot: SelectorRoot;

	/**
	 * Redux store providing `dispatch` and `getState`
	 */
	store: Store;

	/**
	 * Update action to update the content of a module in a Store
	 */
	update: ActionCreatorWithPayload<ReducerUpdateArg, `${string}/update`>;
}
