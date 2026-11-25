import { type DTO_TYPE } from "../branding";
import type { BucketDto } from "./BucketDto";
import type { Providable } from "../injection";
import type { Manager } from "../structure";
import type { Module } from "./Module";

/**
 * A collections of Modules.
 */
export interface Bucket extends Providable {
	/**
	 * Creates a new Module in the bucket.
	 *
	 * @param uid
	 * @param dto
	 */
	createModule(uid: string, dto: Module[typeof DTO_TYPE]): Module;
	readonly [DTO_TYPE]: BucketDto;

	/**
	 * A manager to access Modules in the Bucket by name
	 */
	readonly moduleManager: Manager<Module>;
}
