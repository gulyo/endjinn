import type { ProvidableDto } from "../injection";
import type { TreeNodeDto } from "../structure";

/**
 * Data Transfer Object for Block.
 *
 * The `BLOCK_LABEL` branding is a deliberate phantom (non-runtime) symbol, so it is kept at the
 * type level only.
 */
export interface BlockDto extends ProvidableDto, TreeNodeDto {}
