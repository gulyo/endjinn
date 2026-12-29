import { existsSync, statSync } from "node:fs";
import { dirname, resolve } from "node:path";

import { BARREL_NAMES, SOURCE_EXTENSIONS } from "../guard.constant";

const JS_EXTENSION = /\.(?:m?js|jsx)$/;

/**
 * Resolves relative module specifiers to source files on disk (`./X` → `X.ts`, `X.tsx`, `X/index.ts`, …).
 * Package imports and path aliases are not resolved; they are none of the barrel rules' business.
 */
export class ModuleResolver {
	public resolve(fromFile: string, specifier: string): string | undefined {
		if (!specifier.startsWith(".")) {
			return undefined;
		}
		const base = resolve(dirname(fromFile), specifier.replace(JS_EXTENSION, ""));
		for (const candidate of this.candidates(base)) {
			if (this.isFile(candidate)) {
				return candidate;
			}
		}
		return undefined;
	}

	private candidates(base: string): string[] {
		const files = SOURCE_EXTENSIONS.map((extension) => `${base}${extension}`);
		const barrels = BARREL_NAMES.map((name) => resolve(base, name));
		return [...files, ...barrels];
	}

	private isFile(path: string): boolean {
		return existsSync(path) && statSync(path).isFile();
	}
}
