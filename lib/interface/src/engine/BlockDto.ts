import type { TreeNodeDto } from "../structure";
import type { ProvidableDto } from "../injection";
import type { ModuleDto } from "../stateManagement";

/**
 * Data Transfer Object for Block.
 */
export interface BlockDto extends ProvidableDto, TreeNodeDto, ModuleDto {}
