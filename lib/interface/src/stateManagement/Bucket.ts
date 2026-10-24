import type { Serializable } from "../communication";

export interface Bucket<TContent extends object> extends Serializable<TContent> {
	/**
	 * Human-readable unique identifier.
	 */
	readonly id: string;
	/**
	 * Map of `Module.id` -> `Module.pUid` of Modules associated with this Bucket.
	 */
	readonly moduleIdContainer: Record<string, string>;
}
