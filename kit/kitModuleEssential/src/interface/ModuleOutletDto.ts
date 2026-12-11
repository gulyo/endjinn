import type { Module } from "@endjinn/interface";
import type { ModuleOutletPayload } from "./ModuleOutletPayload";

export type ModuleOutletDto = Module<ModuleOutletPayload>["dto"];
