import type { BlockDto } from "./BlockDto";
import type { Manager } from "../structure";
import type { Bucket } from "../stateManagement";
import { type DTO_TYPE } from "../branding";
import type { Instructor } from "./Instructor";

/**
 * Data Transfer Object for Engine.
 *
 * `layouts` carries the serialized data of the registered Layouts; the Engine's items are
 * available in `itemContainer` and the registered Blocks in `blockContainer`.
 */
export interface EngineDto extends BlockDto {
	buckets?: Manager<Bucket>[typeof DTO_TYPE];
	instructor: Instructor[typeof DTO_TYPE];
}
