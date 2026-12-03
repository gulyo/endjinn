import type { Manager, TreeNodeDto } from "../structure";
import type { ProvidableDto } from "../injection";
import type { Module } from "./Module";

export interface BucketDto extends ProvidableDto, TreeNodeDto {
	modules: Manager<Module>["dto"];
}
