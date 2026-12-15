import type { Alias } from "../structure";
import type { Renderable } from "../render";

/**
 * A map for associating Renderable-s
 */
export type AliasRenderableMap<TAlias extends Alias = Alias> = {
	[alias in TAlias]: Renderable;
};
