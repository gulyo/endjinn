import type { BlockDto } from "./BlockDto";
import type { ManagerNamedDto } from "../structure";
import type { Block } from "./Block";

export interface LayoutDto extends BlockDto, ManagerNamedDto<Block> {
	/**
	 * Blocks registered to the LayoutInstance
	 */
	blockContainer: BlockDto[];
}
