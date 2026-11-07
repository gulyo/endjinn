import type { ProvidableTagged } from "../injection";
import type { Observable } from "../communication";
import type { Named } from "../structure";

/**
 * Represents a typed memory chunk handled by state management.
 */
export interface Module extends ProvidableTagged, Named, Observable {}
