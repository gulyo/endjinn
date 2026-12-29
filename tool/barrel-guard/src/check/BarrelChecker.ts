import { dirname } from "node:path";

import { EXPLICIT_INDEX_SPECIFIER } from "../guard.constant";
import type { ExportIndex, ImportRecord, ModuleParser, ModuleResolver } from "../analysis";
import type { BarrelLocator } from "./BarrelLocator";
import type { BarrelViolation } from "./BarrelViolation";

/**
 * Finds references that cross a folder boundary without using the target folder's barrel (`index.ts`), and
 * references that name the barrel file explicitly (`../calc/index` instead of the bare folder `../calc`).
 *
 * References from a folder to a file of one of its parent folders (for example a shared `units.constant.ts`) are
 * allowed: routing them through the parent's barrel would create an import cycle. The nearest barrel of the target
 * folder is the one required; "highest barrel possible" is left to review.
 */
export class BarrelChecker {
	public constructor(
		private readonly parser: ModuleParser,
		private readonly resolver: ModuleResolver,
		private readonly exportIndex: ExportIndex,
		private readonly locator: BarrelLocator,
	) {}

	public check(files: string[]): BarrelViolation[] {
		const violations: BarrelViolation[] = [];
		for (const file of files) {
			for (const record of this.parser.parse(file).imports) {
				const violation = this.inspect(file, record);
				if (violation !== undefined) {
					violations.push(violation);
				}
			}
		}
		return violations;
	}

	private inspect(file: string, record: ImportRecord): BarrelViolation | undefined {
		const targetFile = this.resolver.resolve(file, record.specifier);
		if (targetFile === undefined) {
			return undefined;
		}
		if (this.locator.isBarrel(targetFile)) {
			return this.inspectBarrelSpecifier(file, record, targetFile);
		}
		const targetDirectory = dirname(targetFile);
		if (targetDirectory === dirname(file)) {
			return undefined;
		}
		if (this.locator.isAncestorFolder(targetDirectory, file)) {
			return undefined;
		}
		const barrelFile = this.locator.barrelOf(targetDirectory);
		const reason = this.unfixableReason(record);
		return {
			file,
			line: record.line,
			specifier: record.specifier,
			targetFile,
			barrelFile,
			names: record.names,
			missingInBarrel: this.missing(barrelFile, record.names),
			fixable: reason === undefined,
			reason,
		};
	}

	private inspectBarrelSpecifier(file: string, record: ImportRecord, barrelFile: string): BarrelViolation | undefined {
		const targetDirectory = dirname(barrelFile);
		const isCrossFolder = targetDirectory !== dirname(file) && !this.locator.isAncestorFolder(targetDirectory, file);
		if (!isCrossFolder || !EXPLICIT_INDEX_SPECIFIER.test(record.specifier)) {
			return undefined;
		}
		return {
			file,
			line: record.line,
			specifier: record.specifier,
			targetFile: barrelFile,
			barrelFile,
			names: record.names,
			missingInBarrel: [],
			fixable: true,
			reason: undefined,
		};
	}

	private missing(barrelFile: string, names: string[]): string[] {
		let exported = new Set<string>();
		try {
			exported = this.exportIndex.namesOf(barrelFile);
		} catch {
			exported = new Set<string>();
		}
		return names.filter((name) => !exported.has(name));
	}

	private unfixableReason(record: ImportRecord): string | undefined {
		if (record.hasDefaultOrNamespace) {
			return "default, namespace or star references cannot be moved to a barrel automatically";
		}
		if (record.names.length === 0) {
			return "side-effect import has no names to export";
		}
		return undefined;
	}
}
