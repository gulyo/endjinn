import type { Module } from "@endjinn/interface";
import type { ModuleSendDataPayload } from "./ModuleSendDataPayload";

export type ModuleSendDataDto = Module<ModuleSendDataPayload>["dto"];
