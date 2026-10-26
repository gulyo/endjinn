# @endjinn/util

Shared utility helpers for the Endjinn ecosystem.

The package contains small, reusable utility functions used across the
ecosystem. Shared types come from [`@endjinn/interface`](../interface).

## Usage

In each consuming project's `package.json`, add it as a workspace dependency:

```json
{
	"dependencies": {
		"@endjinn/util": "workspace:*"
	}
}
```

Then import the utilities:

```ts
import { /* utilities */ } from "@endjinn/util";
```

## Build

- source in `src/`, ESM output + `.d.ts` in `dist/`;
- the JavaScript is packaged with Vite (library mode, workspace dependencies
  kept external); the declarations are emitted by the repo's TypeScript 7
  (`tsconfig.build.json`);
- dual Node.js / browser: no Node globals (`@endjinn/eslint/library` lints
  with `globals.browser` only).
