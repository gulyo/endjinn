import { type DTO_TYPE } from "../branding";
import type { EngineDto } from "./EngineDto";
import type { Block } from "./Block";
import type { Bucket } from "../stateManagement";
import type { Manager } from "../structure";

/**
 * Main orchestrator of the app
 */
export interface Engine extends Block {
	/**
	 * Adds a Bucket to the Engine (state)
	 */
	addBucket(args: { uid: string; bucket: Bucket }): void;
	/**
	 * Registered Buckets
	 */
	readonly buckets: Manager<Bucket>;

	readonly [DTO_TYPE]: EngineDto;
}
