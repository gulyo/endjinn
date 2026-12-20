import type { Module } from "@endjinn/interface";
import type { ModuleInputPayload } from "./ModuleInputPayload";

export type ModuleInputDto = Module<ModuleInputPayload>["dto"];
