# @endjinn/state-redux

Redux-backed state management primitives for the EnDjinn ecosystem.

The package wraps the Redux store in EnDjinn's `Providable` model (a
`ProvidableBase` with a `pUid`, from
[`@endjinn/interface`](../interface) and
[`@endjinn/dependency-injection`](../dependencyInjection)), so EnDjinn state
can be addressed and exchanged alongside the rest of the ecosystem.

Shared types come from [`@endjinn/interface`](../interface) (the `injection`
module). The Redux runtime is a **peer dependency** — the consuming project
provides `redux`, and it is kept external in the published bundle.

## Usage

`redux` is a peer dependency, so a consuming project must depend on it too. In
each consuming project's `package.json`, add both workspace dependencies:

```json
{
	"dependencies": {
		"@endjinn/state-redux": "workspace:*",
		"redux": "^5.0.1"
	}
}
```

Then register the library. `registerProvidableConstructors` requires
`libraryArgs` — `name` for the engine slice and, optionally, a
`sliceInjectorFn` that plugs the slice into an existing Redux store (without
it, the library creates its own store). The call sets up the Redux store and
the domain args, and registers the Redux-backed `Module` implementation (`createModuleRedux`) into the provider set:

```ts
import { registerProvidableConstructors as registerRedux } from "@endjinn/state-redux";
import { ProviderName } from "@endjinn/interface";

registerRedux({ ...args, libraryArgs: { name: "engine" } });

const module = providers[ProviderName.MODULE].provide({ dto: { content: { count: 0 } } });
module.update({ count: 1 });
```

A store the library creates itself appears in the Redux DevTools under the instance name `<name>_store` (`name` being
the slice name, `_engine_` by default).

When the Engine is disposed, the library empties its slice (the `clear` reducer) in every case; a store the library
created itself is additionally disposed (`disposeStore`) after that, while an injected store is left otherwise untouched.

For the full wiring (bootstrap of the provider set, engine and source
registration, …), see `../../tutorial/entry/src/logic/initEntry.ts` — the repo's
canonical consumer.

## Build

- source in `src/`, ESM output + `.d.ts` in `dist/`;
- the JavaScript is packaged with Vite (library mode, workspace dependencies
  and the `redux` peer dependency kept external); the declarations are emitted
  by the repo's TypeScript 7 (`tsconfig.build.json`);
- dual Node.js / browser: no Node globals (`@endjinn/eslint/library` lints
  with `globals.browser` only).
