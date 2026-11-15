import type { Manager } from "../structure";
import type { ProvidableDto } from "../injection";
import type { DTO_TYPE } from "../branding";
import type { Module } from "./Module";
import type { WithUid } from "./WithUid";

export interface BucketDto extends ProvidableDto, Partial<WithUid> {
	moduleManager: Manager<Module>[typeof DTO_TYPE];
}
