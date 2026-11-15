import type { ManagerDto, TreeNodeDto } from "../structure";
import type { Block } from "./Block";
import { type DTO_TYPE } from "../branding";

/**
 * Data Transfer Object for Layout.
 *
 * A Layout is a named Manager of Blocks; its registered Blocks are serialized in `blockContainer`.
 * `itemContainer` carries the serialized (DTO) data of the items; the registered
 * Blocks are additionally available in `blockContainer`.
 */
export type LayoutDto = Block[typeof DTO_TYPE] & ManagerDto<Block[typeof DTO_TYPE]> & TreeNodeDto;
