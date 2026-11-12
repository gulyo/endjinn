import { z } from "zod";
import { type ManagerNamedDto, ManagerNamedDtoSchema } from "../structure";
import type { Module } from "./Module";
import { ModuleDtoSchema } from "./ModuleDto";

export type BucketDto = ManagerNamedDto<Module>;

/**
 * Generic schema factory: pass the Zod schema of the Modules' content to get a concrete schema.
 * (For the type-level default, see {@link BucketDto}.)
 *
 * @param contentSchema - Zod schema describing the content of a contained Module.
 */
export function BucketDtoSchema<TContent extends z.ZodType>(contentSchema: TContent) {
	return ManagerNamedDtoSchema(ModuleDtoSchema(contentSchema));
}
