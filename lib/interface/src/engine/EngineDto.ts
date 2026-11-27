import type { BlockDto } from "./BlockDto";
import type { InstructorDto } from "./InstructorDto";

/**
 * Data Transfer Object for Engine.
 *
 * `layouts` carries the serialized data of the registered Layouts; the Engine's items are
 * available in `itemContainer` and the registered Blocks in `blockContainer`.
 */
export interface EngineDto extends BlockDto {
	instructorDto: InstructorDto;
}
