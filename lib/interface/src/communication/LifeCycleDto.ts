import type { DataTransferObject } from "./DataTransferObject";
import { LifeCycleEventType } from "../enumerable";

export interface LifeCycleDto extends DataTransferObject {
	type: LifeCycleEventType;
}
