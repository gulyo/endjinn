import type { Primitive } from "@endjinn/interface";

export interface ModulePrimitivePayload<TPrimitive extends Primitive = Primitive> {
	label?: string;
	primitive: TPrimitive;
}
