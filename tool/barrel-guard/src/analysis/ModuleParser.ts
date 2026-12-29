import { readFileSync } from "node:fs";

import ts from "typescript";

import { ExportReader } from "./ExportReader";
import { ImportReader } from "./ImportReader";
import type { ParsedModule } from "./ParsedModule";

/**
 * Parses a source file into a {@link ParsedModule}. Results are cached per file, so the parser instance should live
 * as long as the files are not modified (create a new one after writing).
 */
export class ModuleParser {
	private readonly cache = new Map<string, ParsedModule>();
	private readonly exportReader = new ExportReader();
	private readonly importReader = new ImportReader();

	public parse(file: string): ParsedModule {
		const cached = this.cache.get(file);
		if (cached !== undefined) {
			return cached;
		}
		const text = readFileSync(file, "utf8");
		const parsed = this.build(file, text);
		this.cache.set(file, parsed);
		return parsed;
	}

	private build(file: string, text: string): ParsedModule {
		const source = ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true);
		const module: ParsedModule = { file, text, imports: [], exportedNames: [], reExports: [] };
		for (const statement of source.statements) {
			const record = this.importReader.read(source, statement);
			if (record !== undefined) {
				module.imports.push(record);
			}
			const reExport = this.exportReader.readReExport(source, statement);
			if (reExport !== undefined) {
				module.reExports.push(reExport);
			}
			module.exportedNames.push(...this.exportReader.readNames(statement));
		}
		return module;
	}
}
