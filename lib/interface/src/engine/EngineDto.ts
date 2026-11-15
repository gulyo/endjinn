import type { DTO_TYPE } from "../branding";
import type { Block } from "./Block";

/**
 * Data Transfer Object for Engine.
 *
 * `layouts` carries the serialized data of the registered Layouts; the Engine's items are
 * available in `itemContainer` and the registered Blocks in `blockContainer`.
 */
export type EngineDto = Block[typeof DTO_TYPE];
