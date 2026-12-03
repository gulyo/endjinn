import type { CommandFrame } from "./CommandFrame";
import { CommandType } from "../enumerable";
import type { Bucket } from "../stateManagement";

/**
 * Creates a new Bucket
 */
export interface CommandCreateBucketDto extends CommandFrame {
	/**
	 * DTO of the new Bucket.
	 */
	dto: Bucket["dto"];
	type: CommandType.CREATE_BUCKET;

	/**
	 * Unique identifier of the new Bucket
	 */
	uid: string;
}
