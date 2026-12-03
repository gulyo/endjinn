import type { EngineDto } from "./EngineDto";
import type { Block } from "./Block";
import type { Bucket } from "../stateManagement";
import type { Manager } from "../structure";

/**
 * Main orchestrator of the app
 */
export interface Engine<TData extends object = object> extends Block<TData> {
	/**
	 * Adds a Bucket to the Engine (state)
	 */
	addBucket(args: { uid: string; bucket: Bucket }): void;
	/**
	 * Registered Buckets
	 */
	readonly buckets: Manager<Bucket>;

	readonly dto: EngineDto;
}
