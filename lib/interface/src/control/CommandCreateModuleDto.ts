import type { CommandFrame } from "./CommandFrame";
import { CommandType } from "../enumerable";
import type { Module } from "../stateManagement";
import type { PUid } from "../PUid";
import type { PathTree } from "../structure";

/**
 * Creates a new Module
 */
export type CommandCreateModuleDto =
	| (CommandCreateModuleBase & {
			/**
			 * Path of the Bucket to create the Module in.
			 */
			bucketPath: PathTree;
			/**
			 * PUid of the Bucket to create the Module in.
			 */
			bucketPUid?: never;
	  })
	| (CommandCreateModuleBase & {
			/**
			 * Path of the Bucket to create the Module in.
			 */
			bucketPath: never;
			/**
			 * PUid of the Bucket to create the Module in.
			 */
			bucketPUid?: PUid;
	  });

interface CommandCreateModuleBase extends CommandFrame {
	/**
	 * DTO of the new Module.
	 */
	dto: Module["dto"];

	type: CommandType.CREATE_MODULE;

	/**
	 * Unique identifier of the new Model
	 */
	uid: string;
}
