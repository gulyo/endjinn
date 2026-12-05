import type { ExportSection } from "./publish.ts";

/** A (possibly nested) value in a `package.json` `exports` field. */
type ExportsValue = string | Record<string, unknown>;

/** Conditions (in priority order) that resolve to a browser ESM runtime file. */
const IMPORT_CONDITIONS = ["browser", "import", "module", "es2015", "es2017", "esnext", "default"];

/**
 * Normalize a `package.json` `exports` field into a map of section → `{ importFile, typesFile }`.
 * Handles the simple string form (`"./dist/index.js"`), the flat conditions-object form
 * (`{ import: "…", types: "…" }`), and deeply nested condition objects
 * (`{ import: { types: "…", default: "…" } }`) as found in real-world packages such as
 * `@reduxjs/toolkit`.
 * @param exportsField the raw `exports` field of a `package.json`.
 */
export function normalizeExports(
	exportsField: string | Record<string, ExportsValue | undefined>,
): Record<string, ExportSection> {
	const sections: Record<string, ExportSection> = {};
	if (typeof exportsField === "string") {
		sections["."] = { importFile: exportsField };
		return sections;
	}
	for (const [section, value] of Object.entries(exportsField)) {
		if (value == null) {
			continue;
		}
		sections[section] = { importFile: resolveImport(value, IMPORT_CONDITIONS), typesFile: findTypes(value) };
	}
	return sections;
}

/**
 * Find a `types` declaration file anywhere inside a (possibly nested) `exports` condition value.
 * @param value the raw condition value.
 */
function findTypes(value: ExportsValue | undefined): string | undefined {
	if (value == null || typeof value === "string") {
		return value;
	}
	if (typeof value["types"] === "string") {
		return value["types"];
	}
	for (const nested of Object.values(value)) {
		const found = findTypes(nested as ExportsValue | undefined);
		if (found != null) {
			return found;
		}
	}
	return undefined;
}

/**
 * Resolve a (possibly nested) `exports` condition value to a concrete file path, following the given
 * conditions in priority order and recursing into nested condition objects.
 * @param value the raw condition value (a file path string, or a nested object of conditions).
 * @param conditions the conditions to try, in priority order.
 */
function resolveImport(value: ExportsValue | undefined, conditions: string[]): string | undefined {
	if (value == null) {
		return undefined;
	}
	if (typeof value === "string") {
		return value;
	}
	for (const condition of conditions) {
		const resolved = resolveImport(value[condition] as ExportsValue | undefined, conditions);
		if (resolved != null) {
			return resolved;
		}
	}
	return undefined;
}
