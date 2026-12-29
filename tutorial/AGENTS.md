# AGENTS.md — tutorial projects

> Tutorial-specific rules for the projects in this folder. The root [`AGENTS.md`](../AGENTS.md) **still applies in
> full** (global style, ESLint rules, version governance, barrels, file naming, …) — this file only adds the
> tutorial-specific details.

## Purpose and rules

1. **Built, not published.** Tutorial apps demonstrate the ecosystem — they are **not** npm-publishable
   (`private: true`, no publish metadata needed like libs/kits have). They still resolve versions through
   `catalog:` / `workspace:*` (root version-governance rule); only throwaway experiments in `test/` are exempt
   from catalog pins.
2. **Presets match the project type, never `library`.** Extend the shared preset that fits the project's
   actual runtime — plain browser/Vite app → `base` presets; Node.js → `node`; React → `react`; Angular →
   `angular` (there is deliberately **no `vite` preset**); the Node.js side of a Vite project uses
   `@endjinn/typescript/vite.json` (see `@endjinn/eslint` / `@endjinn/typescript` READMEs for the full preset
   lists). `entry` uses `@endjinn/eslint/react` and `@endjinn/typescript/react.json` because it is a React app built
   with Vite.
3. **`entry` is the living example.** `tutorial/entry` is the repo's canonical consumer of
   `@endjinn/design`, `@endjinn/communication-rxjs`, `@endjinn/state-redux`, `@endjinn/engine` on top of the
   `@endjinn/dependency-injection` provider system. `kit/AGENTS.md` points to
   `entry/src/logic/initEntry.ts` as the reference for the supported `registerProvidableConstructors`
   call shapes (`{ providers }`, `{ providers, domain }`, `{ providers, libraryArgs }`). Whenever a calling convention
   in any
   `lib` or `kit` changes, update `entry` in the same change — it is documentation by running code.
4. **Vite by default.** Per the root bundler rule, tutorial apps bundle with Vite (the Angular variant excepted,
   which uses the Angular CLI per the `@endjinn/eslint/angular` preset documentation).
5. **`step` holds `LogicLibrary` steps.** Every step in `tutorial/step` implements `LogicLibrary`
   (`lib/interface/src/injection/LogicLibrary.ts`): `initLogic(engine?)` takes or creates an `Engine`, applies the
   step's logic on it and returns it. **Steps are standalone**: they are independent projects that know nothing of
   other steps, never use logic from them (no dependency on another step, no shared code) and are never chained. Each
   step sets up everything it needs itself, even where that duplicates another step. Scaffolding procedure: **`create-tutorial-step`** skill (`.agents/skills/create-tutorial-step/SKILL.md`).
   Steps are libraries that use a Renderer kit, so their `tsconfig` extends `library-react.json` (React) or
   `library-angular.json` (Angular). If the framework is not stated when a step is requested, ask before creating it.
6. **`back` holds back-ends.** Node.js apps (mostly Express) in `tutorial/back/backN` that contain and run the logic
   controlling the Engine of the step `stepNNN` they serve (`back005` ↔ `step005`). Presets: `@endjinn/eslint/node`,
   `@endjinn/typescript/back.json` (extends `node.json`; adds the `dom` lib, as shared libs use DOM types, and
   `allowImportingTsExtensions`, as the Vite config imports `.ts` sources). Built with Vite (`defineLibraryConfig`, a single `dist/index.js`), run in dev
   with `tsx watch --conditions=@endjinn/source`. Steps and back-ends are independent applications: `tutorial/entry`
   carries no step-specific patches, so a back-end enables CORS itself and its step calls it by a fixed `localhost` URL
   (demo only).
