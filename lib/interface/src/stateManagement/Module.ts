import type { Providable, Tagged } from "../injection";
import type { Observable } from "../communication";
import type { DTO_TYPE } from "../branding";
import type { ModuleDto } from "./ModuleDto";
import type { WithUid } from "./WithUid";

/**
 * Represents a typed memory chunk handled by state management.
 */
export interface Module<TContent extends object = object> extends Providable, WithUid {
	/**
	 * The actual content of the Module
	 */
	get content(): TContent;
	readonly [DTO_TYPE]: ModuleDto<TContent>;
	/**
	 * An observable reporting all changes of Module content
	 */
	readonly observable: Observable<TContent>;

	/**
	 * A Tag container
	 */
	readonly tagged: Tagged;

	/**
	 * Updates the provided portion of the content.
	 *
	 * @param content
	 */
	update(content: Partial<TContent>): void;
}
