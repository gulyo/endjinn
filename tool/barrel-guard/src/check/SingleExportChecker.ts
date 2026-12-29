import type { ModuleParser } from "../analysis";
import { CONSTANT_FILE_SUFFIX } from "../guard.constant";
import type { BarrelLocator } from "./BarrelLocator";
import type { SingleExportViolation } from "./SingleExportViolation";

/**
 * Enforces "one export per file": barrels and `*.constant.ts` files are exempt, every other file may export exactly one
 * name (function overloads count once).
 */
export class SingleExportChecker {
	public constructor(
		private readonly parser: ModuleParser,
		private readonly locator: BarrelLocator,
	) {}

	public check(files: string[]): SingleExportViolation[] {
		const violations: SingleExportViolation[] = [];
		for (const file of files) {
			if (this.isExempt(file)) {
				continue;
			}
			const names = [...new Set(this.parser.parse(file).exportedNames.map((record) => record.name))];
			if (names.length > 1) {
				violations.push({ file, exports: names });
			}
		}
		return violations;
	}

	private isExempt(file: string): boolean {
		return this.locator.isBarrel(file) || file.endsWith(CONSTANT_FILE_SUFFIX);
	}
}
