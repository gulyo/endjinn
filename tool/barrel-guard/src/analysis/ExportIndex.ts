import type { ModuleParser } from "./ModuleParser";
import type { ModuleResolver } from "./ModuleResolver";

/**
 * Answers which names a module makes available, following `export * from` chains (cycle-safe).
 */
export class ExportIndex {
	public constructor(
		private readonly parser: ModuleParser,
		private readonly resolver: ModuleResolver,
	) {}

	public namesOf(file: string): Set<string> {
		return this.collect(file, new Set<string>());
	}

	private collect(file: string, visited: Set<string>): Set<string> {
		const names = new Set<string>();
		if (visited.has(file)) {
			return names;
		}
		visited.add(file);
		const module = this.parser.parse(file);
		for (const record of module.exportedNames) {
			names.add(record.name);
		}
		for (const reExport of module.reExports) {
			const target = reExport.star ? this.resolver.resolve(file, reExport.specifier) : undefined;
			if (target !== undefined) {
				this.collect(target, visited).forEach((name) => names.add(name));
			}
		}
		return names;
	}
}
