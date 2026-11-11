import { type DTO_TYPE } from "../branding";
import type { NamedDto } from "./NamedDto";

/**
 * To support structures, certain items support naming.
 * The name is a human-readable identifier, which is unique inside the parent item.
 * This makes it possible to navigate a path of names inside a structure - a tree by definition.
 */
export interface Named {
	readonly [DTO_TYPE]: NamedDto;
	/**
	 * Human-readable unique identifier.
	 */
	readonly name: string;
}
