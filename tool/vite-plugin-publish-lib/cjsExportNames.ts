import fs from "node:fs";
import { createRequire } from "node:module";

/**
 * Matches a line that starts an ES module statement, which marks the entry file as ESM. The statement may follow a
 * `;` or `}` on the same line, and the keyword may be followed directly by `{` or `*` (minified code:
 * `...;export{a as b}`).
 */
const ESM_SYNTAX = /(?:^|[;}])\s*(?:import|export)[\s{*]/m;

/** The names that never become named exports of a generated wrapper. */
const EXCLUDED_NAMES = new Set(["default", "__esModule"]);

/**
 * Discover the named exports of a CommonJS peer entry by loading it in Node (with the production
 * runtime, matching what the bundle ships).
 *
 * A CommonJS module bundled to ESM only gets `export default`, so `import { useState } from "react"` would
 * fail in the browser; the returned names let the plugin generate real named exports.
 * @param entryFile the absolute path of the peer's entry file.
 * @returns the export names, or `null` when the entry is an ES module (nothing to generate) or cannot be loaded.
 */
export function cjsExportNames(entryFile: string): string[] | null {
	if (entryFile.endsWith(".mjs") || ESM_SYNTAX.test(fs.readFileSync(entryFile, "utf-8"))) {
		return null;
	}
	const previousEnv = process.env["NODE_ENV"];
	process.env["NODE_ENV"] = "production";
	try {
		const loaded: unknown = createRequire(entryFile)(entryFile);
		if (loaded == null || (typeof loaded !== "object" && typeof loaded !== "function")) {
			return null;
		}
		return Object.keys(loaded).filter((name) => !EXCLUDED_NAMES.has(name));
	} catch {
		return null;
	} finally {
		if (previousEnv === undefined) {
			delete process.env["NODE_ENV"];
		} else {
			process.env["NODE_ENV"] = previousEnv;
		}
	}
}
