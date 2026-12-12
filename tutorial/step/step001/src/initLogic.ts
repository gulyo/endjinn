import type { Engine } from "@endjinn/interface";
import { initEngine } from "./initEngine";

/**
 * `LogicLibrary.initLogic` of this step: returns the passed Engine, or creates one. This step has no further logic.
 * @param engine
 */
export const initLogic = (engine?: Engine): Engine => initEngine(engine);
