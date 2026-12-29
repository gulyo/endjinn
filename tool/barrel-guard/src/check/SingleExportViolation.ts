/**
 * A file (neither a barrel nor a `*.constant.ts` file) that exports more than one name.
 */
export interface SingleExportViolation {
	exports: string[];
	file: string;
}
