import type { LayoutDto } from "./LayoutDto";

/**
 * Data Transfer Object for Engine.
 *
 * `layouts` carries the serialized data of the registered Layouts; the Engine's items are
 * available in `itemContainer` and the registered Blocks in `blockContainer`.
 */
export type EngineDto = LayoutDto & {
	layouts?: LayoutDto[];
};
