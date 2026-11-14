import type { BlockDto } from "./BlockDto";

/**
 * Data Transfer Object for Layout.
 *
 * A Layout is a named Manager of Blocks; its registered Blocks are serialized in `blockContainer`.
 * `itemContainer` carries the serialized (DTO) data of the items; the registered
 * Blocks are additionally available in `blockContainer`.
 */
export type LayoutDto = BlockDto & {
	/**
	 * Container of the serialized items.
	 */
	itemContainer: BlockDto[];
};
