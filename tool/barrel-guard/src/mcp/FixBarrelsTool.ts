import { z } from "zod";

import { GuardSession } from "./GuardSession";
import { GuardTool } from "./GuardTool";

/**
 * `fix_barrels`: adds the missing barrel entries and rewrites offending imports to use the barrels. Dry run by default.
 */
export class FixBarrelsTool extends GuardTool<{ root?: string; apply?: boolean }> {
	protected readonly description =
		"Add missing entries to index.ts barrels and rewrite imports to go through them. Dry run unless apply is true.";
	protected readonly input = {
		root: z.string().optional().describe("Directory to scan, relative to the project root"),
		apply: z.boolean().optional().describe("Write the changes; omit or false only reports the plan"),
	};
	protected readonly name = "fix_barrels";

	protected run(args: { root?: string; apply?: boolean }): unknown {
		const report = new GuardSession(this.projectRoot.resolve(args.root)).fix(args.apply === true);
		const display = (path: string): string => this.projectRoot.display(path);
		return {
			applied: report.applied,
			rewrittenImports: report.rewrittenImports.map((item) => ({ ...item, file: display(item.file) })),
			barrelChanges: report.barrelChanges.map((item) => ({ ...item, barrel: display(item.barrel) })),
			skipped: report.skipped.map((item) => ({ ...item, file: display(item.file) })),
		};
	}
}
