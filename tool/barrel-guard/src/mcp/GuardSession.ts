import { ExportIndex, ModuleParser, ModuleResolver, SourceScanner } from "../analysis";
import { BarrelChecker, BarrelLocator, SingleExportChecker } from "../check";
import type { BarrelViolation, SingleExportViolation } from "../check";
import { BarrelFixer } from "../fix";
import type { FixReport } from "../fix";

/**
 * One analysis run over a directory. Every tool call creates a fresh session so that no cached parse result outlives
 * the files it was read from.
 */
export class GuardSession {
	private readonly parser = new ModuleParser();
	private readonly resolver = new ModuleResolver();
	private readonly exportIndex = new ExportIndex(this.parser, this.resolver);
	private readonly files: string[];
	private readonly locator = new BarrelLocator();

	public constructor(root: string) {
		this.files = new SourceScanner().scan(root);
	}

	public barrelViolations(): BarrelViolation[] {
		return new BarrelChecker(this.parser, this.resolver, this.exportIndex, this.locator).check(this.files);
	}

	public fix(apply: boolean): FixReport {
		return new BarrelFixer(this.parser, this.exportIndex).fix(this.barrelViolations(), apply);
	}

	public get scannedFiles(): number {
		return this.files.length;
	}

	public singleExportViolations(): SingleExportViolation[] {
		return new SingleExportChecker(this.parser, this.locator).check(this.files);
	}
}
