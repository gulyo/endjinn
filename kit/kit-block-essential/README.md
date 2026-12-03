# @endjinn/kit-block-essential

Essential `Block` implementations for the Endjinn ecosystem.

A kit implements frequently used Endjinn elements as concrete, specific
implementations of the generic interfaces / base classes / default classes
from `lib/`: the `Block` implementations in this package will descend from
the generic `Block` base classes shipped by
[`@endjinn/engine`](../engine) (e.g. `createBlockBase`, `createEngineDefault`), while
shared types come from [`@endjinn/interface`](../interface).

No `Block` implementations are provided yet — the package barrel is
intentionally empty.

## Usage

In each consuming project's `package.json`, add it as a workspace dependency:

```json
{
	"dependencies": {
		"@endjinn/kit-block-essential": "workspace:*"
	}
}
```

Then import the kit:

```ts
import { /* kit */ } from "@endjinn/kit-block-essential";
```

## Build

- source in `src/`, ESM output + `.d.ts` in `dist/`;
- the JavaScript is packaged with Vite (library mode, workspace dependencies
  kept external); the declarations are emitted by the repo's TypeScript 7
  (`tsconfig.build.json`);
- dual Node.js / browser: no Node globals (`@endjinn/eslint/library` lints
  with `globals.browser` only);
- the package is always kept ready to be published to npm.
