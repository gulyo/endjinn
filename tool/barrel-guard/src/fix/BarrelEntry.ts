import type { ReExportStatement } from "../analysis";

/**
 * The pending state of one `export [type] { ... } from "<specifier>"` statement of a barrel: the elements it has now,
 * the ones added by the fixer, and the existing statement it extends (none when a new line is appended).
 */
export interface BarrelEntry {
	added: string[];
	elements: string[];
	specifier: string;
	statement?: ReExportStatement;
	typeOnly: boolean;
}
