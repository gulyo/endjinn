import type { TaggedDto } from "./TaggedDto";
import type { Tag } from "./Tag";
import type { Providable } from "./Providable";

/**
 * Tagging makes filtering of specific items easier.
 *
 * Use case example: Modules are created runtime. Finding all that contain questions is easier if one could filter
 * for "#question" tag.
 */
export interface Tagged extends Providable {
	/**
	 * Sets one or more Tags
	 * @param tag
	 */
	addTag(tag: Tag | Tag[]): void;

	readonly dto: TaggedDto;

	/**
	 * Checks if the instance has a specific Tag.
	 * @param tag
	 */
	has(tag: Tag): boolean;

	/**
	 * Removes a Tag from the instance
	 * @param tag
	 */
	remove(tag: Tag | Tag[]): void;
}
