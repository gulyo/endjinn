import { z } from "zod";

import { GuardSession } from "./GuardSession";
import { GuardTool } from "./GuardTool";

/**
 * `check_single_export`: reports files (other than barrels and `*.constant.ts`) that export more than one name.
 */
export class CheckSingleExportTool extends GuardTool<{ root?: string }> {
	protected readonly description =
		"Find files that export more than one thing; barrels and *.constant.ts files are exempt (read-only).";
	protected readonly input = {
		root: z.string().optional().describe("Directory to scan, relative to the project root"),
	};
	protected readonly name = "check_single_export";

	protected run(args: { root?: string }): unknown {
		const session = new GuardSession(this.projectRoot.resolve(args.root));
		const violations = session
			.singleExportViolations()
			.map((violation) => ({ ...violation, file: this.projectRoot.display(violation.file) }));
		return { scannedFiles: session.scannedFiles, violationCount: violations.length, violations };
	}
}
