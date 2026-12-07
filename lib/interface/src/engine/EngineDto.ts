import type { BlockDto } from "./BlockDto";
import type { Instructor } from "./Instructor";

/**
 * Data Transfer Object for Engine.
 *
 * `layouts` carries the serialized data of the registered Layouts; the Engine's items are
 * available in `itemContainer` and the registered Blocks in `blockContainer`.
 */
export interface EngineDto extends BlockDto {
	instructor: Instructor["dto"];
}
