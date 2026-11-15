import type { Block } from "./Block";
import { type DTO_TYPE } from "../branding";
import type { LayoutDto } from "./LayoutDto";
import type { Manager, TreeNode } from "../structure";

export interface Layout extends Block, Manager<Block>, TreeNode {
	readonly [DTO_TYPE]: LayoutDto;
}
