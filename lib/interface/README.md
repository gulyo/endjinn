# @endjinn/interface

Shared TypeScript interfaces used by the Endjinn monorepo projects.

The package exists so application and tooling projects share one canonical
source of types instead of duplicating them:

```ts
import type {} from /* ... */ "@endjinn/interface";
```

## Usage

In each consuming project's `package.json`, add it as a workspace dependency:

```json
{
	"devDependencies": {
		"@endjinn/interface": "workspace:*"
	}
}
```

Then import the types.

## JSON schemas

The package publishes its DTO types as JSON schemas, generated at build time by
[`@endjinn/vite-plugin-json-schema`](../../tool/vite-plugin-json-schema) (see that plugin's README for the full
adoption guide):

- `./dto_schema.json` — all generated schema entries, aggregated
- `./dto_schema` — the importable view (`schemas`, `byName`, `definitions`)

```ts
import { schemas } from "@endjinn/interface/dto_schema";
```

## Build

- source in `src/`, ESM output + `.d.ts` in `dist/`;
- the JavaScript is packaged with Vite (library mode); the declarations are
  emitted by the repo's TypeScript 7 (`tsconfig.build.json`);
- built with the shared `@endjinn/typescript/library` preset, TypeScript 7;
- dual Node.js / browser: no Node globals (`@endjinn/eslint/library` lints
  with `globals.browser` only);
- the `branding` symbols (`BLOCK_LABEL`, `DTO_TYPE`) stay compile-time only —
  they are type-level keys and must not appear at runtime.
