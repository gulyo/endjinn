/**
 * To support structures, certain items support naming.
 * The name is a human-readable identifier, which is unique inside the parent item.
 * This makes it possible to navigate a path of names inside a structure - a tree by definition.
 */
export interface Named {
	/**
	 * Human-readable unique identifier.
	 */
	readonly name: string;
}
