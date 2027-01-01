import type { Engine, EngineSnapshotDto, ProviderProvideArg } from "@endjinn/interface";
import type { EngineSetupHook } from "./EngineSetupHook";

/**
 * Arguments of {@link EngineBuilder.build}.
 */
export interface EngineBuilderArgs {
	/**
	 * Provide arguments of the Engine (address, Dto with the Instructor's Processors and empty Managers). The `pUid` of
	 * the Dto is replaced with the snapshot's.
	 */
	engine: ProviderProvideArg<Engine>;

	/**
	 * Adds what a snapshot leaves out (Couriers, Processors) before the Commands are instructed
	 */
	setup?: EngineSetupHook;

	/**
	 * Snapshot to rebuild, from `Engine.serialize()` (or `Engine.structure()` for a rebuild without payloads)
	 */
	snapshot: EngineSnapshotDto;
}
