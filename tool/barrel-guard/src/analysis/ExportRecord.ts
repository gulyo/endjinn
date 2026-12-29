/**
 * One name a module makes available to others.
 *
 * `typeOnly` is true for interfaces, type aliases and `export type { ... }` entries, so that barrels can re-export them
 * with `export type`, as `verbatimModuleSyntax` requires.
 */
export interface ExportRecord {
	name: string;
	typeOnly: boolean;
}
