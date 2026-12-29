/**
 * The outcome of a fix run. With `applied` false nothing was written: the report is the plan (dry run).
 */
export interface FixReport {
	applied: boolean;
	barrelChanges: { barrel: string; added: string[] }[];
	rewrittenImports: { file: string; line: number; from: string; to: string }[];
	skipped: { file: string; line: number; reason: string }[];
}
