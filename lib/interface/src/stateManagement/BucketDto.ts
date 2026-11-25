import type { Manager } from "../structure";
import type { ProvidableDto } from "../injection";
import type { DTO_TYPE } from "../branding";
import type { Module } from "./Module";

export interface BucketDto extends ProvidableDto {
	moduleManager: Manager<Module>[typeof DTO_TYPE];
}
