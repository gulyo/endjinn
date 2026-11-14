import type { ProvidableDto } from "./ProvidableDto";

/**
 * Providable instance that supports Tags to make filtering easier
 */
export type ProvidableTaggedDto = ProvidableDto & {
	/**
	 * List of the Tags this instance has
	 */
	tagContainer?: (string | number)[];
};
