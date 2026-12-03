import { type DTO_TYPE } from "../branding";
import type { BucketDto } from "./BucketDto";
import type { Providable } from "../injection";
import type { Manager, TreeNodeItem } from "../structure";
import type { Module } from "./Module";

/**
 * A collections of Modules.
 */
export interface Bucket extends Providable, TreeNodeItem<Bucket> {
	/**
	 * Adds a new Module to the bucket.
	 *
	 * @param args
	 */
	addModule(args: { uid: string; module: Module }): void;
	readonly [DTO_TYPE]: BucketDto;

	/**
	 * A manager to access Modules in the Bucket by name
	 */
	readonly modules: Manager<Module>;
}
