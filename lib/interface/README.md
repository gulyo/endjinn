# @endjinn/interface

Shared TypeScript interfaces used by the Endjinn monorepo projects.

The package exists so application and tooling projects share one canonical
source of types instead of duplicating them:

```ts
import type { /* ... */ } from "@endjinn/interface";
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

## Build

- source in `src/`, ESM output + `.d.ts` in `dist/`;
- the JavaScript is packaged with Vite (library mode); the declarations are
  emitted by the repo's TypeScript 7 (`tsconfig.build.json`);
- built with the shared `@endjinn/typescript/library` preset, TypeScript 7;
- dual Node.js / browser: no Node globals (`@endjinn/eslint/library` lints
  with `globals.browser` only);
- DTO types are Zod schemas — the `*Schema` exports are pure runtime values
  (no side effects), and the `*Dto` type names are their `z.infer`-ed shapes;
- the `branding` symbols (`BLOCK_LABEL`, `DTO_TYPE`) stay compile-time only —
  they are type-level keys and must not appear at runtime.
