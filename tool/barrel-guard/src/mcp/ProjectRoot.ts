import { isAbsolute, relative, resolve } from "node:path";

/**
 * Resolves the directory a tool call works on. It must stay inside the server's working directory (the project root
 * Claude Code starts the server in), because the fix tool writes files.
 */
export class ProjectRoot {
	public constructor(private readonly base: string = process.cwd()) {}

	public display(path: string): string {
		return relative(this.base, path) || ".";
	}

	public resolve(requested?: string): string {
		const root = resolve(this.base, requested ?? ".");
		const offset = relative(this.base, root);
		if (offset.startsWith("..") || isAbsolute(offset)) {
			throw new Error(`"${requested ?? "."}" is outside the project root ${this.base}`);
		}
		return root;
	}
}
