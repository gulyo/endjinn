import type { DataTransferObject } from "../communication";
import type { Tag } from "./Tag";

/**
 * Providable instance that supports Tags to make filtering easier
 */
export interface TaggedDto extends DataTransferObject {
	/**
	 * List of the Tags this instance has
	 */
	tagContainer?: Tag[];
}
