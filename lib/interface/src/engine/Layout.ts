import type { Block } from "./Block";
import type { BlockDto } from "./BlockDto";
import { type DTO_TYPE } from "../branding";
import type { LayoutDto } from "./LayoutDto";
import type { ManagerNamed } from "../structure";

export interface Layout extends Block, ManagerNamed<Block, BlockDto> {
	readonly [DTO_TYPE]: LayoutDto;
}
