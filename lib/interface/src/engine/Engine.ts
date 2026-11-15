import { type DTO_TYPE } from "../branding";
import type { EngineDto } from "./EngineDto";
import type { Block } from "./Block";

export interface Engine extends Block {
	readonly [DTO_TYPE]: EngineDto;
}
