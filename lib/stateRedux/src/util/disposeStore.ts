import type { Store } from "redux";

/**
 * Releases a Store that was created by this library: replaces its reducer with one that always yields an empty
 * state, which drops all slice state. Redux offers no way to remove foreign subscribers, so those stay registered
 * but receive no further state.
 */
export const disposeStore = (store: Store): void => {
	store.replaceReducer(() => ({}));
};
