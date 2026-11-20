import type { State } from "./State";

/**
 * Engine slice structure in the full software state
 */
export type FullState = {
	[x: string]: State;
};
