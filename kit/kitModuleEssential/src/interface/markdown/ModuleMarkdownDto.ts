import type { Module } from "@endjinn/interface";
import type { ModuleMarkdownPayload } from "./ModuleMarkdownPayload";

export type ModuleMarkdownDto = Module<ModuleMarkdownPayload>["dto"];
