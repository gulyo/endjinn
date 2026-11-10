import type { Block } from "./Block";
import { type DTO_TYPE } from "../branding";
import type { LayoutDto } from "./LayoutDto";
import type { ManagerNamed } from "../structure";

export interface Layout extends Block, ManagerNamed {
	addBlock(): void;

	readonly [DTO_TYPE]: LayoutDto;
}
