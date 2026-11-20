import type { FullState } from "./FullState";
import type { State } from "./State";

/**
 * Selects the Engine state (slice) from the full state
 */
export interface SelectorRoot {
	(state: FullState): State;
}
