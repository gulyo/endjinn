import type { BlockDto } from "./BlockDto";
import type { ManagerDto } from "../structure";

export interface LayoutDto extends BlockDto, ManagerDto {
	/**
	 * Blocks registered to the LayoutInstance
	 */
	blockContainer: BlockDto[];
}
