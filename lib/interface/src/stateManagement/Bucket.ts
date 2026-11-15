import { type DTO_TYPE } from "../branding";
import type { BucketDto } from "./BucketDto";
import type { Providable } from "../injection";
import type { Manager } from "../structure";
import type { Module } from "./Module";

export interface Bucket extends Providable {
	readonly [DTO_TYPE]: BucketDto;
	readonly moduleManager: Manager<Module>;
}
