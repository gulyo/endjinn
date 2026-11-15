import type { Providable, Tagged } from "../injection";
import type { DataTransferObject, Observable } from "../communication";
import type { DTO_TYPE } from "../branding";
import type { ModuleDto } from "./ModuleDto";
import type { WithUid } from "./WithUid";

/**
 * Represents a typed memory chunk handled by state management.
 */
export interface Module<TContent extends DataTransferObject = DataTransferObject> extends Providable, WithUid {
	readonly [DTO_TYPE]: ModuleDto<TContent>;
	readonly observable: Observable<TContent>;
	readonly tagged: Tagged;
}
