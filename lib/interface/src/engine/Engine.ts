import { type DTO_TYPE } from "../branding";
import type { EngineDto } from "./EngineDto";
import type { Layout } from "./Layout";

export interface Engine extends Layout {
	readonly [DTO_TYPE]: EngineDto;
}
