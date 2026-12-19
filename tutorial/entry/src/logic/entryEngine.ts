import type { Engine } from "@endjinn/interface";
import { initEntry } from "./initEntry";

/**
 * The Engine of the entry app, created once. Every Engine owns its own Providers, so code outside the Engine (like the
 * theme selector) reaches them through this instance.
 */
export const entryEngine: Engine = initEntry();
