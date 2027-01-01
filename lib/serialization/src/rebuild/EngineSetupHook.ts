import type { Engine } from "@endjinn/interface";

/**
 * Setup of a rebuilt Engine that is not part of a snapshot: adds the Couriers and Processors. Runs after the Engine is
 * provided and before the snapshot Commands are instructed.
 */
export type EngineSetupHook = (engine: Engine) => void | Promise<void>;
