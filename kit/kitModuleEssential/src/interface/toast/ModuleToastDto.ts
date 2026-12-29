import type { Module } from "@endjinn/interface";
import type { ModuleToastPayload } from "./ModuleToastPayload";

export type ModuleToastDto = Module<ModuleToastPayload>["dto"];
