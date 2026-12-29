/**
 * An `export ... from "<specifier>"` statement of a module (typically of a barrel).
 *
 * `elements` hold the source text of each named element (for example `A` or `A as B`) so a statement can be extended
 * without losing aliases. `star` is true for `export * from` and `export * as X from`.
 */
export interface ReExportStatement {
	elements: string[];
	end: number;
	specifier: string;
	star: boolean;
	start: number;
	typeOnly: boolean;
}
