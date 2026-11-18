import path from "node:path";
import { createGenerator } from "ts-json-schema-generator";
import type { Plugin } from "vite";
import { buildIndexTs, createEntry, JSON_INDENT, matchFiles, type SchemaEntry } from "./generate.ts";

/** ts-json-schema-generator defaults applied before the user's `generator` overrides. */
const DEFAULT_GENERATOR = {
	expose: "export",
	functions: "hide",
	skipTypeCheck: true,
} as const;
/** Default base output name (without extension) for the aggregated index module (`dto_schema.ts` / `dto_schema.json`). */
const DEFAULT_NAME = "dto_schema";
/** Options of the `@endjinn/vite-plugin-json-schema` Vite plugin. */
export interface JsonSchemaPluginOptions {
	/**
	 * Additional `ts-json-schema-generator` options merged on top of the defaults
	 * (`expose`, `functions`, `skipTypeCheck`), e.g. `{ strict: true, jsDoc: "basic", tsconfig: "./tsconfig.json" }`.
	 * See the `Config` type of `ts-json-schema-generator` for the full list.
	 */
	generator?: Record<string, unknown>;
	/** Glob pattern(s) of the TypeScript files to generate schemas for, relative to the Vite root (e.g. all files ending in `.model.ts`). */
	include: string | string[];
	/**
	 * Base output name (without extension) for the aggregated index files. Emits `<name>.json` and
	 * an importable `<name>.ts` view. Default: `dto_schema` (i.e. `dto_schema.ts` / `dto_schema.json`).
	 */
	name?: string;
	/** Restrict the emitted definitions to these top-level type names (plus their `#/definitions/…` dependencies). Default: all. */
	types?: string | string[];
}

type GeneratorOptions = typeof DEFAULT_GENERATOR & Record<string, unknown>;

/**
 * Vite plugin that generates JSON schemas (via `ts-json-schema-generator`) into the build output
 * (default: `dist/`) for every TypeScript file matching `include`:
 *
 * - `<file>.schema.json` per matched source file — a JSON Schema document with one definition
 *   per top-level exported type (`User`, `Role`, …)
 * - `dto_schema.json` (default) — all generated schema entries, aggregated
 * - `dto_schema.ts` (default) — an importable, iterable view of `dto_schema.json`: export `schemas`,
 *   `byName`, `definitions`, so another project can import and iterate the generated schemas
 *
 * The base output name (without extension) of the aggregated files can be overridden with the
 * `name` option (e.g. `name: "my_schemas"` emits `my_schemas.ts` / `my_schemas.json`).
 *
 * Example:
 *
 * ```
 * import jsonSchema from "@endjinn/vite-plugin-json-schema";
 *
 * export default defineConfig({ plugins: [jsonSchema({ include: "src/models/*.ts" })] });
 * ```
 */
export default function jsonSchema(options: JsonSchemaPluginOptions): Plugin {
	const includes = Array.isArray(options.include) ? options.include : [options.include];
	const types =
		options.types == null ? undefined : new Set(Array.isArray(options.types) ? options.types : [options.types]);
	const name = options.name ?? DEFAULT_NAME;
	const generatorOptions: GeneratorOptions = { ...DEFAULT_GENERATOR, ...options.generator };
	let root = process.cwd();
	return {
		name: "@endjinn/vite-plugin-json-schema",
		configResolved(config) {
			root = path.resolve(config.root);
		},
		async generateBundle() {
			const files = await matchFiles(root, includes);
			if (files.length === 0) {
				this.warn(
					`@endjinn/vite-plugin-json-schema: no files matched [${includes.join(", ")}] — no schemas were generated.`,
				);
				return;
			}
			const entries: SchemaEntry[] = [];
			for (const file of files) {
				const generator = createGenerator({ ...generatorOptions, path: file });
				const entry = createEntry(generator.createSchema.bind(generator), root, file, types);
				if (entry != null) {
					entries.push(entry);
				}
			}
			entries.sort((a, b) => a.name.localeCompare(b.name));
			if (entries.length === 0) {
				this.warn("@endjinn/vite-plugin-json-schema: matched files contain no generable top-level types.");
				return;
			}
			for (const entry of entries) {
				this.emitFile({
					type: "asset",
					fileName: `${entry.name}.schema.json`,
					source: JSON.stringify(entry.schema, null, JSON_INDENT) + "\n",
				});
			}
			this.emitFile({
				type: "asset",
				fileName: `${name}.json`,
				source: JSON.stringify(entries, null, JSON_INDENT) + "\n",
			});
			this.emitFile({ type: "asset", fileName: `${name}.ts`, source: buildIndexTs(name) });
		},
	};
}
