# @endjinn/state-redux

Redux-backed state management primitives for the Endjinn ecosystem.

The package wraps the Redux store in Endjinn's `Providable` model (a
`ProvidableBase` with a `pUid`, from
[`@endjinn/interface`](../interface) and
[`@endjinn/dependency-injection`](../dependency-injection)), so Endjinn state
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

Then import the primitives:

```ts
import { StateStore } from "@endjinn/state-redux";
import type { Reducer } from "redux";

type CounterAction = { type: "increment" } | { type: "decrement" };

const reducer: Reducer<{ count: number }, CounterAction> = (state = { count: 0 }, action) =>
	action.type === "increment" ? { count: state.count + 1 } : state;

const store = new StateStore({ pUid: undefined }, reducer);
store.dispatch({ type: "increment" });
console.log(store.state); // { count: 1 }
```

## Build

- source in `src/`, ESM output + `.d.ts` in `dist/`;
- the JavaScript is packaged with Vite (library mode, workspace dependencies
  and the `redux` peer dependency kept external); the declarations are emitted
  by the repo's TypeScript 7 (`tsconfig.build.json`);
- dual Node.js / browser: no Node globals (`@endjinn/eslint/library` lints
  with `globals.browser` only).
