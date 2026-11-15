import type { Providable, Tagged } from "../injection";
import type { DataTransferObject, Observable } from "../communication";
import type { DTO_TYPE } from "../branding";
import type { ModuleDto } from "./ModuleDto";

/**
 * Represents a typed memory chunk handled by state management.
 */
export interface Module<TContent extends DataTransferObject = DataTransferObject>
	extends Providable, Observable<TContent> {
	readonly [DTO_TYPE]: ModuleDto<TContent>;
	readonly tagged: Tagged;
}
