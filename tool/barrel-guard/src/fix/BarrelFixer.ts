import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

import type { ExportIndex, ExportRecord, ModuleParser } from "../analysis";
import type { BarrelViolation } from "../check";
import { BarrelFile } from "./BarrelFile";
import type { FixReport } from "./FixReport";
import { SpecifierPath } from "./SpecifierPath";
import type { TextEdit } from "./TextEdit";
import { TextEditor } from "./TextEditor";

/**
 * Repairs {@link BarrelViolation}s: adds the missing entries to the target folder's barrel (creating it when needed)
 * and rewrites the offending specifier to go through that barrel. Without `apply` it only reports the plan.
 */
export class BarrelFixer {
	private readonly editor = new TextEditor();
	private readonly specifiers = new SpecifierPath();

	public constructor(
		private readonly parser: ModuleParser,
		private readonly exportIndex: ExportIndex,
	) {}

	public fix(violations: BarrelViolation[], apply: boolean): FixReport {
		const report: FixReport = { applied: apply, rewrittenImports: [], barrelChanges: [], skipped: [] };
		const barrels = new Map<string, BarrelFile>();
		const edits = new Map<string, TextEdit[]>();
		for (const violation of violations) {
			const reason = this.plan(violation, barrels, edits, report);
			if (reason !== undefined) {
				report.skipped.push({ file: violation.file, line: violation.line, reason });
			}
		}
		for (const barrel of barrels.values()) {
			report.barrelChanges.push({ barrel: barrel.path, added: barrel.added });
		}
		if (apply) {
			this.write(barrels, edits);
		}
		return report;
	}

	private plan(
		violation: BarrelViolation,
		barrels: Map<string, BarrelFile>,
		edits: Map<string, TextEdit[]>,
		report: FixReport,
	): string | undefined {
		if (!violation.fixable) {
			return violation.reason;
		}
		const error = violation.targetFile === violation.barrelFile ? undefined : this.planBarrel(violation, barrels);
		if (error !== undefined) {
			return error;
		}
		const to = this.specifiers.toBarrel(violation.file, violation.barrelFile);
		const record = this.parser.parse(violation.file).imports.find((candidate) => candidate.line === violation.line);
		if (record === undefined) {
			return "import not found at the reported line";
		}
		const fileEdits = edits.get(violation.file) ?? [];
		fileEdits.push({ start: record.start, end: record.end, text: JSON.stringify(to) });
		edits.set(violation.file, fileEdits);
		report.rewrittenImports.push({ file: violation.file, line: violation.line, from: violation.specifier, to });
		return undefined;
	}

	private planBarrel(violation: BarrelViolation, barrels: Map<string, BarrelFile>): string | undefined {
		const records = this.recordsOf(violation);
		if (typeof records === "string") {
			return records;
		}
		const barrel = barrels.get(violation.barrelFile) ?? BarrelFile.load(violation.barrelFile, this.parser);
		const missing = new Set(violation.missingInBarrel);
		barrel.ensure(
			violation.targetFile,
			records.filter((record) => missing.has(record.name)),
		);
		barrels.set(violation.barrelFile, barrel);
		return undefined;
	}

	private recordsOf(violation: BarrelViolation): ExportRecord[] | string {
		const target = this.parser.parse(violation.targetFile);
		const available = this.exportIndex.namesOf(violation.targetFile);
		const unknown = violation.names.filter((name) => !available.has(name));
		if (unknown.length > 0) {
			return `target does not export: ${unknown.join(", ")}`;
		}
		return violation.names.map(
			(name) => target.exportedNames.find((record) => record.name === name) ?? { name, typeOnly: false },
		);
	}

	private write(barrels: Map<string, BarrelFile>, edits: Map<string, TextEdit[]>): void {
		for (const barrel of barrels.values()) {
			mkdirSync(dirname(barrel.path), { recursive: true });
			writeFileSync(barrel.path, barrel.render());
		}
		for (const [file, fileEdits] of edits) {
			writeFileSync(file, this.editor.apply(this.parser.parse(file).text, fileEdits));
		}
	}
}
