import type { Providable } from "../injection";
import type { Serializable } from "../communication";

/**
 * Represents a typed memory chunk handled by state management.
 */
export interface Module<TContent extends object> extends Providable, Serializable<TContent> {
	readonly bucketId: string;
	/**
	 * Human-readable Bucket level unique identifier.
	 */
	readonly id: string;
}
