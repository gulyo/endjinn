import type { Providable } from "../injection";
import type { EngineDto } from "./EngineDto";
import type { Serializable } from "../communication";

export interface Engine extends Providable, Serializable<EngineDto> {}
