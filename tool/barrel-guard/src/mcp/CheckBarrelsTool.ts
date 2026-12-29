import { z } from "zod";

import { GuardSession } from "./GuardSession";
import { GuardTool } from "./GuardTool";

/**
 * `check_barrels`: reports imports that cross a folder boundary without using the target folder's barrel.
 */
export class CheckBarrelsTool extends GuardTool<{ root?: string }> {
	protected readonly description =
		"Find imports that reach into another folder without going through its index.ts barrel (read-only).";
	protected readonly input = {
		root: z.string().optional().describe("Directory to scan, relative to the project root"),
	};
	protected readonly name = "check_barrels";

	protected run(args: { root?: string }): unknown {
		const session = new GuardSession(this.projectRoot.resolve(args.root));
		const violations = session.barrelViolations().map((violation) => ({
			...violation,
			file: this.projectRoot.display(violation.file),
			targetFile: this.projectRoot.display(violation.targetFile),
			barrelFile: this.projectRoot.display(violation.barrelFile),
		}));
		return { scannedFiles: session.scannedFiles, violationCount: violations.length, violations };
	}
}
