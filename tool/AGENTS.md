# AGENTS.md — tool projects

> Tool-specific rules for the projects in this folder. The root [`AGENTS.md`](../AGENTS.md) **still applies in full**
> (global style, ESLint rules, version governance, …) — this file only adds the tool-specific details.

## What this section is

The presets in `tool/` — not the projects that consume them — describe the **exact rules in force** in the monorepo.
When a project disagrees with a preset, change the preset; never fork a local `.prettierrc*` / `eslintrc*` /
tsconfig preset around one.

## Non-negotiables

1. **Single source of truth.** Each package in this folder is the one place its domain's rules are defined:
   formatting in `@endjinn/prettier`, linting in `@endjinn/eslint`, stylesheet linting in `@endjinn/stylelint`, Vite builds in `@endjinn/vite-config`, compilation in `@endjinn/typescript`. A change
   that "fixes" one package's behavior for a single consumer by changing the shared preset must also update every
   consumer it impacts (and the section member table if scope changed).
2. **Typed configs.** Shared tooling configs are TypeScript files (`tool/eslint/*.ts`, `tool/prettier/index.ts`)
   with `main` pointing at the `.ts` directly: ESLint ≥ 9.22 (and v10) load `eslint.config.ts` and TS presets
   natively via `jiti`; Prettier ≥ 3.6 loads `index.ts` configs. Keep the presets consumable by those tool versions
   — no build step, no `dist/` indirection.
3. **Keep the style trio in sync.** `@endjinn/prettier` (`index.ts`) ≡ the `prettier/prettier` rule in
   `tool/eslint/base.ts` ≡ the root `.editorconfig` (incl. `max_line_length` ≡ `printWidth`) stay synchronized by
   construction: change **all three in one change** whenever the style changes (root rule 3).
4. **Two TypeScript APIs side by side.** `typescript-eslint` (and `ts-api-utils`) cannot run on the TypeScript 7
   native compiler, so the lint toolchain pins classic `typescript@6` through the named catalog
   `catalogs.typescript-classic`; the repo's `tsc` keeps using TypeScript 7. Do **not** merge or drop either
   catalog entry — the two run deliberately side by side.

## Documentation

- Each package's README is the **only place** its conventions and options are documented — the root `AGENTS.md`
  keeps only a one-line pointer. When you change a preset, update that package's README (rules, options, notes)
  **in the same change**.
- The `tool/eslint` and `tool/typescript` READMEs document the exact rules/conventions their presets enforce; treat
  them as the reference implementation of the monorepo's style (root rule 5).
