import type { ExportRecord } from "./ExportRecord";
import type { ImportRecord } from "./ImportRecord";
import type { ReExportStatement } from "./ReExportStatement";

/**
 * The static facts about one source file that the checkers and the fixer work with.
 *
 * `exportedNames` lists every name the module exports, including names forwarded by `export { x } from`; names behind
 * `export * from` are not included (see `reExports` with `star`).
 */
export interface ParsedModule {
	exportedNames: ExportRecord[];
	file: string;
	imports: ImportRecord[];
	reExports: ReExportStatement[];
	text: string;
}
