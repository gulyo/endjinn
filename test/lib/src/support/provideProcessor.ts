import { type Engine, type Processor, ProviderName } from "@endjinn/interface";
import type { KeyProcessor } from "@endjinn/engine";

/**
 * Provides a single Processor, so its `process` can be called directly (outside of the Instructor).
 */
export const provideProcessor = (engine: Engine, key: KeyProcessor): Processor =>
	engine.sysArgs.providers[ProviderName.PROCESSOR].provide({ key, dto: { address: { key } } });
