import type { Alias, Renderable } from "@endjinn/interface";

export type Snapshot<TAlias extends Alias = Alias> = {
	[alias in TAlias]: Renderable["data"];
};
