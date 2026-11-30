import type { CommandFrame } from "./CommandFrame";
import { CommandType } from "../enumerable";
import { type DTO_TYPE } from "../branding";
import type { Module } from "../stateManagement";
import type { PUid } from "../PUid";

/**
 * Creates a new Bucket
 */
export interface CommandCreateModuleDto extends CommandFrame {
	/**
	 * PUid of the Bucket to create the Module in.
	 */
	bucketPUid?: PUid;
	/**
	 * Uid of the Bucket to create the Module in.
	 */
	bucketUid?: string;

	/**
	 * DTO of the new Module.
	 */
	dto: Module[typeof DTO_TYPE];

	type: CommandType.CREATE_MODULE;

	/**
	 * Unique identifier of the new Model
	 */
	uid: string;
}
