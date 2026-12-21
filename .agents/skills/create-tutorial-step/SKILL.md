---
name: create-tutorial-step
description: Use when creating a new tutorial step (tutorial/step/stepNNN, a LogicLibrary) or when changing how steps are wired into tutorial/entry. Covers the standalone rule, scaffolding from an existing step, initLogic contract and registration.
---

# create-tutorial-step

Steps are **library projects** that implement `LogicLibrary` (`lib/interface/src/injection/LogicLibrary.ts`):
`initLogic(engine?: Engine): Engine` takes or creates an `Engine`, applies the step's complete logic on it (including the
Layout it needs) and returns it. No HTML, no UI of their own. Not published (`private: true`).

## Rules

- **Steps are standalone**: no dependency on another step, no shared code, never chained. Each step sets up everything
  it needs itself (its own `initEngine`), even where that duplicates another step.
- **Ask which Renderer framework (React or Angular) if the request did not say.** Never guess: it decides the tsconfig
  preset. React: `@endjinn/typescript/library-react.json` + `@endjinn/kit-renderer-essential-react`;
  Angular: `library-angular.json`. Add only `noEmit: true` locally.
- ESLint: `@endjinn/eslint/library`. Workspace deps `workspace:*`, everything else `catalog:`.
- **Call `engine.ready()` last.** `initLogic` ends with `void engineActual.ready();` (just before `return`), after every
  Module, Renderer, Trigger and subscriber (e.g. a Reducer on a Courier) exists - it transmits the `SYSTEM_INIT`
  Message, so listeners created later would miss it. The same holds for `tutorial/entry` (`src/index.tsx`, after its
  setup and `renderRoot`).
- Give the step's Redux slice its package name (`@tutorial/stepNNN`).
- One export per file; helpers in their own files; constants in `<topic>.constant.ts`.

## Steps

1. Copy a step (`step002` for a React Layout + Renderer example, `step001` for the minimal one) to
   `tutorial/step/stepNNN` (skip `dist/`, `node_modules/`, `.turbo/`); rename `package.json` `name`
   (`@tutorial/stepNNN`), `description`, README. Keep `private: true`.
2. Keep the layout: `package.json`, `eslint.config.ts`, `tsconfig.json`, `tsconfig.build.json`, `vite.config.ts`,
   `README.md`, `src/index.ts` barrel (+ `src/initEngine.ts`, `src/initLogic.ts`).
3. `pnpm install` at the repo root, then `pnpm --filter @tutorial/stepNNN run lint`, `run check-types`, `run build`.
4. Register in the consumer `tutorial/entry`: `devDependencies` in `package.json` and the `libraries` list of
   `publishLib` in `vite.config.ts`.
5. Docs: member tables of `tutorial/step/README.md` and `tutorial/README.md`; step README (what `initLogic` does).
