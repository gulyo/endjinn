import type { CommandFrame } from "./CommandFrame";
import { CommandType } from "../enumerable";
import { type DTO_TYPE } from "../branding";
import type { Bucket } from "../stateManagement";

/**
 * Creates a new Bucket
 */
export interface CommandCreateBucketDto extends CommandFrame {
	/**
	 * DTO of the new Bucket.
	 */
	dto: Bucket[typeof DTO_TYPE];
	type: CommandType.CREATE_BUCKET;

	/**
	 * Unique identifier of the new Bucket
	 */
	uid: string;
}
