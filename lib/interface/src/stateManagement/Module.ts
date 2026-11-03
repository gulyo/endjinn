import type { ProvidableTagged } from "../injection";
import type { Observable, Serializable } from "../communication";
import type { Named } from "../structure";

/**
 * Represents a typed memory chunk handled by state management.
 */
export interface Module<TContent extends object>
	extends ProvidableTagged, Serializable<TContent>, Named, Observable<TContent> {}
