import type { TreeNodeDto } from "../structure";
import type { ProvidableDto } from "../injection";

/**
 * Data Transfer Object for Block.
 */
export interface BlockDto extends ProvidableDto, TreeNodeDto {}
