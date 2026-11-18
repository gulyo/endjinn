# @endjinn/vite-plugin-json-schema

Vite plugin (tool convention — raw `.ts`, main points at `index.ts`) that generates
JSON schemas with [ts-json-schema-generator](https://www.npmjs.com/package/ts-json-schema-generator)
for the TypeScript files matching a glob, in any Vite project.

During `vite build` it emits into the project's build output (default: `dist/`):

- `<file>.schema.json` per matched source file — a JSON Schema document (`$schema`,
  `definitions`) with one definition per top-level exported type
- `dto_schema.json` (default) — all generated schema entries, aggregated
- `dto_schema.ts` (default) — an importable, iterable view of `dto_schema.json`: exports
  `schemas` (array), `byName` (map) and `definitions` (flat type name → schema lookup),
  so another project can import the generated schemas and iterate them

The base output name (without extension) of the aggregated `json` / `ts` files defaults to
`dto_schema` and can be overridden with the `name` option (e.g. `name: "my_schemas"` emits
`my_schemas.json` / `my_schemas.ts`).

## Usage

In the consuming project's `vite.config.ts`:

```ts
import { defineConfig } from "vite";
import jsonSchema from "@endjinn/vite-plugin-json-schema";

export default defineConfig({
	plugins: [jsonSchema({ include: "src/models/*.ts" })],
});
```

In a workspace package add the plugin to `devDependencies`:

```json
{
	"devDependencies": {
		"@endjinn/vite-plugin-json-schema": "workspace:*"
	}
}
```

Then consume the generated schemas from another package:

```ts
import { byName, definitions, schemas } from "@tutorial/entry/dist/dto_schema.ts";

for (const entry of schemas) {
	// entry.file, entry.name, entry.schema.definitions
}

const user = definitions.User;
```

## Options

| Option       | Type                              | Notes                                                                                   |
| ------------ | --------------------------------- | --------------------------------------------------------------------------------------- |
| `include`    | `string \| string[]`              | **required** — glob pattern(s) of the source files, relative to the Vite `root`         |
| `name`       | `string`                          | default: `dto_schema` — base output name (without extension) of the aggregated `json` / `ts` files |
| `types`      | `string \| string[]`              | default: all — keep only these top-level type names (plus their `#/definitions/…` deps) |
| `generator`  | `Record<string, unknown>`         | extra `ts-json-schema-generator` options, merged on top of the defaults                 |

Defaults applied for `generator`: `{ expose: "export", functions: "hide", skipTypeCheck: true }`.
See the `Config` type of `ts-json-schema-generator` for the full option list
(`jsDoc`, `strictTuples`, `additionalProperties`, `tsconfig`, …).

## Notes

- Top-level exported functions/consts are not schemas and are skipped; a matched
  file with no generable types produces no output.
- JSDoc descriptions are included (`jsDoc: "extended"` by default) — a `@word`
  inside a description is parsed by the generator as a tag and will end the
  description.
- Schemas are (re)generated on every `vite build`, so a `dist/` cleanup removes them too.
