import type { Providable, Tagged } from "../injection";
import type { DataTransferObject, Observable } from "../communication";
import type { Named } from "../structure";
import { type DTO_TYPE } from "../branding";
import type { ModuleDto } from "./ModuleDto";

/**
 * Represents a typed memory chunk handled by state management.
 */
export interface Module<TContent extends DataTransferObject = DataTransferObject>
	extends Providable, Tagged, Named, Observable<TContent> {
	readonly [DTO_TYPE]: ModuleDto<TContent>;
}
