import { useSyncExternalStore } from "react";
import type { PanelState, PanelStore } from "../model";

/**
 * Subscribes a component to the panel state.
 * @param store The panel store.
 * @returns The current state; the component re-renders on every change.
 */
export function usePanelState(store: PanelStore): PanelState {
	return useSyncExternalStore(store.subscribe, store.getState);
}
