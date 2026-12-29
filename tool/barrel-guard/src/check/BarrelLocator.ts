import { existsSync } from "node:fs";
import { basename, dirname, resolve } from "node:path";

import { BARREL_NAMES, DEFAULT_BARREL_NAME } from "../guard.constant";

/**
 * Knows where the barrel of a folder is (or would be) and which files are barrels.
 */
export class BarrelLocator {
	public barrelOf(directory: string): string {
		for (const name of BARREL_NAMES) {
			const candidate = resolve(directory, name);
			if (existsSync(candidate)) {
				return candidate;
			}
		}
		return resolve(directory, DEFAULT_BARREL_NAME);
	}

	public isAncestorFolder(candidate: string, file: string): boolean {
		const folder = dirname(file);
		return folder !== candidate && folder.startsWith(`${candidate}/`);
	}

	public isBarrel(file: string): boolean {
		return BARREL_NAMES.includes(basename(file));
	}
}
