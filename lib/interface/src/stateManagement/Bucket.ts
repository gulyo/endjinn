import type { Module } from "./Module";
import type { ManagerNamed, Named } from "../structure";
import { type DTO_TYPE } from "../branding";
import type { BucketDto } from "./BucketDto";

export interface Bucket extends ManagerNamed<Module>, Named {
	readonly [DTO_TYPE]: BucketDto;
}
