import type { Alias } from "../structure";
import type { LayoutAreaEntryDto } from "./LayoutAreaEntryDto";

/**
 * Serialized Areas of a Layout: the entries of every Area, by the key of the Area.
 */
export type LayoutAreasDto<TAlias extends Alias = Alias, TArea extends Alias = Alias> = {
	[area in TArea]?: LayoutAreaEntryDto<TAlias>[];
};
