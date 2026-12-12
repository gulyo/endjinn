import type { Module, Primitive } from "@endjinn/interface";
import type { ModulePrimitivePayload } from "./ModulePrimitivePayload";

export interface ModulePrimitive<TPrimitive extends Primitive = Primitive> extends Module<
	ModulePrimitivePayload<TPrimitive>
> {
	readonly dto: Module<ModulePrimitivePayload<TPrimitive>>["dto"];
}
