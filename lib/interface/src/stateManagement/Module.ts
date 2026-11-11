import type { ProvidableTagged } from "../injection";
import type { Observable } from "../communication";
import type { Named } from "../structure";
import { type DTO_TYPE } from "../branding";
import type { ModuleDto } from "./ModuleDto";

/**
 * Represents a typed memory chunk handled by state management.
 */
export interface Module<TContent extends object = object> extends ProvidableTagged, Named, Observable {
	readonly [DTO_TYPE]: ModuleDto<TContent>;
}
