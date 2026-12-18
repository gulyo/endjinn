import type { Alias } from "../structure";
import type { LocationRendererOutput } from "./LocationRenderable";

export interface AssignRendererToAreaArgs<
	TAlias extends Alias = Alias,
	TArea extends Alias = Alias,
> extends LocationRendererOutput<TArea> {
	alias: TAlias;
}
