import { readdirSync } from "node:fs";
import { extname, join } from "node:path";

import { DECLARATION_SUFFIX, IGNORED_DIRECTORIES, SOURCE_EXTENSIONS } from "../guard.constant";

/**
 * Lists the TypeScript source files below a directory, skipping dependencies, build output and tool folders.
 */
export class SourceScanner {
	public scan(root: string): string[] {
		const files: string[] = [];
		this.walk(root, files);
		return files.sort();
	}

	private isSource(name: string): boolean {
		return SOURCE_EXTENSIONS.includes(extname(name)) && !name.endsWith(DECLARATION_SUFFIX);
	}

	private walk(directory: string, files: string[]): void {
		for (const entry of readdirSync(directory, { withFileTypes: true })) {
			const path = join(directory, entry.name);
			if (entry.isDirectory() && !IGNORED_DIRECTORIES.includes(entry.name)) {
				this.walk(path, files);
			}
			if (entry.isFile() && this.isSource(entry.name)) {
				files.push(path);
			}
		}
	}
}
