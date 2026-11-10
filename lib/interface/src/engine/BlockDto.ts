import type { ProvidableDto } from "../injection";
import { type BLOCK_LABEL } from "../branding";
import type { BlockModuleMap } from "./BlockModuleMap";

export interface BlockDto extends ProvidableDto {
	readonly [BLOCK_LABEL]: string;
	/**
	 * A mapping between the inner labels of the Block and actual Modules
	 */
	blockModuleMap: BlockModuleMap<BlockDto[typeof BLOCK_LABEL]>;
}
