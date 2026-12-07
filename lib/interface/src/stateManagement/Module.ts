import type { ModuleDto } from "./ModuleDto";
import type { Renderable } from "../render";

/**
 * Represents a typed memory chunk handled by state management.
 */
export interface Module<TContent = unknown> extends Renderable<TContent> {
	readonly dto: ModuleDto<TContent>;

	update(content: Partial<TContent>): void;
}
