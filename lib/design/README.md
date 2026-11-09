# @endjinn/design

Design primitives for the Endjinn ecosystem.

## Usage

In each consuming project's `package.json`, add the workspace dependency:

```json
{
	"dependencies": {
		"@endjinn/design": "workspace:*"
	}
}
```

Then import from the package:

```ts
import { /* ... */ } from "@endjinn/design";
```

## Build

- source in `src/`, ESM output + `.d.ts` in `dist/`;
- the JavaScript is packaged with Vite (library mode, runtime dependencies
  kept external); the declarations are emitted by the repo's TypeScript 7
  (`tsconfig.build.json`);
- dual Node.js / browser: no Node globals (`@endjinn/eslint/library` lints
  with `globals.browser` only).
