/**
 * The few members of a hast (HTML syntax tree) node the Markdown plugins rely on.
 */
export interface HastNode {
	children?: HastNode[];
	properties?: Record<string, unknown>;
	tagName?: string;
	type: string;
	value?: string;
}
