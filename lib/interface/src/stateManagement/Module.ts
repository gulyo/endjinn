import type { ProvidableTagged } from "../injection";
import type { Serializable } from "../communication";
import type { Named } from "../structure";
import type { Observable } from "../communication/Observable";

/**
 * Represents a typed memory chunk handled by state management.
 */
export interface Module<TContent extends object>
	extends ProvidableTagged, Serializable<TContent>, Named, Observable<TContent> {}
