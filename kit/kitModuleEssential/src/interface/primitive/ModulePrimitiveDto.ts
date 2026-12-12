import type { ModulePrimitivePayload } from "./ModulePrimitivePayload";
import type { Module, Primitive } from "@endjinn/interface";

export type ModulePrimitiveDto<TPrimitive extends Primitive = Primitive> = Module<
	ModulePrimitivePayload<TPrimitive>
>["dto"];
