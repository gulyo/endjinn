import type { MessageHeader, PUid } from "@endjinn/interface";
import { DEFAULT_RENDERER_WEIGHT, generatePUid } from "@endjinn/util";

/**
 * Builds the header of the Engine's life cycle start Messages (`SYSTEM_INIT` from `ready()`, `SYSTEM_RESTORED` from
 * `restored()`), so both carry the same header.
 */
export class LifeCycleHeaderFactory {
	public create(engineId: PUid): MessageHeader {
		return {
			counter: 0,
			defaultWeight: DEFAULT_RENDERER_WEIGHT,
			engineId,
			pUid: generatePUid(),
			timestamp: Date.now(),
		};
	}
}
