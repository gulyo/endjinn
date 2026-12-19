# step — tutorial steps

Holds the tutorial steps. Each step is a [`LogicLibrary`](../../lib/interface/src/injection/LogicLibrary.ts): a
library that carries one piece of application logic and exposes it through `initLogic(engine?)`.

## Concept

- `initLogic` takes an `Engine` - or creates one when none is passed -, applies the logic of the step on it, and
  returns the `Engine`.
- **Steps are standalone.** Every step is an independent project: it knows nothing of the other steps, never uses
  logic from them (no dependency on another step, no shared code) and is never chained with them. Each step sets up
  everything it needs itself, even where that duplicates another step.
- It is the logic-side counterpart of a `ProvidableLibrary`: a `ProvidableLibrary` registers Providable
  constructors (*what can be built*), a `LogicLibrary` uses the built Engine (*what the app does*).

## Members

| Project                | Package             | Purpose                                                  |
|------------------------|---------------------|----------------------------------------------------------|
| [step001](./step001)   | `@tutorial/step001` | Sets up the `Engine` (`initEngine`); exposes `initLogic`. |
| [step002](./step002)   | `@tutorial/step002` | Standalone; a `main` Layout with a `markdown` Renderer that is streamed chunk by chunk (typing + fade-in). |

## Creating a new step

Steps are **library projects** (`@endjinn/eslint/library`, and the `library-react.json` / `library-angular.json` presets of `@endjinn/typescript`), not
apps: no HTML, no UI of their own.

1. **Ask which Renderer framework the step uses — React or Angular — if it was not stated.** Never guess: the
   framework decides the `tsconfig` preset. Extend `@endjinn/typescript/library-react.json` for React or
   `@endjinn/typescript/library-angular.json` for Angular (add only `noEmit: true` locally, no further overrides),
   and depend on the matching renderer kit (`@endjinn/kit-renderer-essential-react` for React).
2. Copy an existing step (e.g. `step001`) to `tutorial/step/stepNNN` and rename the package to `@tutorial/stepNNN`
   (`package.json` `name`, `description`, README). Keep `private: true`.
3. Keep the layout: `package.json`, `eslint.config.ts`, `tsconfig.json`, `tsconfig.build.json`, `vite.config.ts`,
   `README.md`, `src/index.ts` barrel. Workspace runtime dependencies are `workspace:*`, everything else `catalog:`.
4. Do **not** depend on any other step. Export an `initLogic(engine?: Engine): Engine` that returns the passed `Engine`
   (or creates one with the step's own `initEngine`), applies this step's complete logic on it - including the
   Layout it needs - and returns it. Give the step's Redux slice its package name (`@tutorial/stepNNN`).
5. One export per file; keep helper functions in their own files.
6. Run `pnpm install` at the repo root, then `lint`, `check-types` and `build` for the new project.
7. Register the step in the consumer, `tutorial/entry`: add it to `devDependencies` in `package.json` and to the
   `libraries` list of `publishLib` in `vite.config.ts`.
8. Add the step to the member tables of this README and of [`../README.md`](../README.md).
