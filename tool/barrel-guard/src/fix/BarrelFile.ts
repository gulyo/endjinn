import { existsSync } from "node:fs";
import { basename, extname } from "node:path";

import type { ExportRecord, ModuleParser, ParsedModule } from "../analysis";
import type { BarrelEntry } from "./BarrelEntry";
import type { TextEdit } from "./TextEdit";
import { TextEditor } from "./TextEditor";

/**
 * An in-memory barrel: records the names that must be exported from sibling files and renders the resulting text.
 *
 * Existing `export { ... } from "./X"` statements of the same kind (value or type) are extended in place; anything else
 * is appended as a new statement. A barrel that does not exist yet starts empty.
 */
export class BarrelFile {
	private readonly editor = new TextEditor();
	private readonly entries = new Map<string, BarrelEntry>();

	public constructor(
		public readonly path: string,
		private readonly module: ParsedModule | undefined,
	) {}

	public get added(): string[] {
		return [...this.entries.values()].flatMap((entry) => entry.added);
	}

	public ensure(targetFile: string, records: ExportRecord[]): void {
		const specifier = `./${basename(targetFile, extname(targetFile))}`;
		for (const typeOnly of [false, true]) {
			const names = records.filter((record) => record.typeOnly === typeOnly).map((record) => record.name);
			if (names.length > 0) {
				this.entry(specifier, typeOnly, names);
			}
		}
	}

	public static load(path: string, parser: ModuleParser): BarrelFile {
		return new BarrelFile(path, existsSync(path) ? parser.parse(path) : undefined);
	}

	public render(): string {
		const edits: TextEdit[] = [];
		const appended: string[] = [];
		for (const entry of this.entries.values()) {
			if (entry.added.length === 0) {
				continue;
			}
			const text = this.statement(entry);
			if (entry.statement === undefined) {
				appended.push(text);
			} else {
				edits.push({ start: entry.statement.start, end: entry.statement.end, text });
			}
		}
		const edited = this.editor.apply(this.module?.text ?? "", edits);
		const separator = edited === "" || edited.endsWith("\n") ? "" : "\n";
		return appended.length === 0 ? edited : `${edited}${separator}${appended.join("\n")}\n`;
	}

	private create(specifier: string, typeOnly: boolean): BarrelEntry {
		const statement = this.module?.reExports.find(
			(candidate) => candidate.specifier === specifier && candidate.typeOnly === typeOnly && !candidate.star,
		);
		return { specifier, typeOnly, statement, elements: [...(statement?.elements ?? [])], added: [] };
	}

	private entry(specifier: string, typeOnly: boolean, names: string[]): void {
		const key = `${typeOnly ? "type" : "value"}:${specifier}`;
		const entry = this.entries.get(key) ?? this.create(specifier, typeOnly);
		for (const name of names) {
			if (!entry.elements.includes(name)) {
				entry.elements.push(name);
				entry.added.push(name);
			}
		}
		this.entries.set(key, entry);
	}

	private statement(entry: BarrelEntry): string {
		const keyword = entry.typeOnly ? "export type" : "export";
		return `${keyword} { ${entry.elements.join(", ")} } from "${entry.specifier}";`;
	}
}
