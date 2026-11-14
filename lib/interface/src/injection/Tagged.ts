import { type DTO_TYPE } from "../branding";
import type { ProvidableTaggedDto } from "./ProvidableTaggedDto";
import type { Serializable } from "../communication";

/**
 * Tagging makes filtering of specific items easier.
 *
 * Use case example: Modules are created runtime. Finding all that contain questions is easier if one could filter
 * for "#question" tag.
 */
export interface Tagged extends Serializable {
	readonly [DTO_TYPE]: ProvidableTaggedDto;

	/**
	 * Query optimized container for the tags.
	 */
	tagContainer?: Set<string | number>;
}
