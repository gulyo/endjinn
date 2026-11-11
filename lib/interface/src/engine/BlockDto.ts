import type { ProvidableDto } from "../injection";
import { type BLOCK_LABEL } from "../branding";
import type { BlockModuleMap } from "./BlockModuleMap";
import type { NamedDto } from "../structure";

export interface BlockDto extends ProvidableDto, NamedDto {
	readonly [BLOCK_LABEL]: string;
	/**
	 * A mapping between the inner labels of the Block and actual Modules
	 */
	blockModuleMap: BlockModuleMap<BlockDto[typeof BLOCK_LABEL]>;
}
