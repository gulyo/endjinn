import { type DTO_TYPE } from "../branding";
import type { BucketDto } from "./BucketDto";
import type { Providable } from "../injection";
import type { Manager } from "../structure";
import type { Module } from "./Module";
import type { WithUid } from "./WithUid";

/**
 * A collections of Modules.
 */
export interface Bucket extends Providable, WithUid {
	readonly [DTO_TYPE]: BucketDto;
	readonly moduleManager: Manager<Module>;
}
