import type { BlockDto } from "./BlockDto";
import type { Renderable } from "../render";

/**
 * Block is the unit of implementing logic.
 * A Block is associated with certain Modules.
 * This set of Modules define on which data the Blocks work with / watches.
 * Based on tha watched data, the Block produces derived data, calculated with the inside logic.
 */
export interface Block<TData = unknown> extends Renderable<TData> {
	readonly dto: BlockDto;
}
