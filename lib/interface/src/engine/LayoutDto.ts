import { z } from "zod";
import { BlockDtoSchema } from "./BlockDto";

/**
 * Standard structure of serializing Layouts.
 *
 * A Layout is a named Manager of Blocks; its registered Blocks are serialized in `blockContainer`.
 */
export const LayoutDtoSchema = BlockDtoSchema.extend({
	/**
	 * Container of the serialized items.
	 */
	itemContainer: z.array(BlockDtoSchema),
	/**
	 * Blocks registered to the LayoutInstance
	 */
	blockContainer: z.array(BlockDtoSchema),
});

/**
 * Data Transfer Object for Layout.
 *
 * `itemContainer` carries the serialized (DTO) data of the items; the registered
 * Blocks are additionally available in `blockContainer`.
 */
export type LayoutDto = z.infer<typeof LayoutDtoSchema>;
