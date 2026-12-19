# AGENTS.md — lib projects

> Lib-specific rules for the projects in this folder. The root [`AGENTS.md`](../AGENTS.md) **still applies in full**
> (global style, ESLint rules, version governance, barrels, file naming, …) — this file only adds the lib-specific
> details.

## What belongs in lib

`lib` packages are **generic**: building blocks, contracts, base classes, shared types. Concrete, ready-to-use
implementations of those are **kits** and live in [`../kit/AGENTS.md`](../kit/AGENTS.md) — not in `lib`.

## Non-negotiables

1. **Libs count as libraries.** `eslint.config.ts` uses `@endjinn/eslint/library`; the tsconfigs extend
   `@endjinn/typescript/library.json`. Dual Node.js / browser: no Node globals (`globals.browser` only).
2. **Always Vite.** Every lib bundles with Vite in library mode (mirror `lib/engine/vite.config.ts` — `es` format,
   workspace runtime dependencies kept external, sourcemap); declarations are emitted by `tsc` via
   `tsconfig.build.json` (TypeScript 7).
3. **Always npm-publishable.** Each lib's `package.json` must stay publish-ready (see `lib/engine` for the exact
   shape): `0.1.0`-style version, MIT license, `type: module`, `exports` with the custom `@endjinn/source`
   condition, `files: ["dist"]`, `sideEffects: false`, `repository`, `private: false`.
4. **Third-party runtimes are peer dependencies.** When a package is essentially a wrapper over an external runtime
   (`rxjs`, `redux`), that runtime is a **peer dependency** — the consuming project provides it and it is kept
   external in the published bundle.

## Providable implementations and project layout

- Implementations of `Providable` descendants (`Block`, `Module`, ...) are built by `createX(baseClass)` factories and
  use the `withSource` mixin for `Source` members: **`providable-implementation`** skill
  (`.agents/skills/providable-implementation/SKILL.md`).
- Creating a package / the exact file shapes: **`create-lib-or-kit-project`** skill
  (`.agents/skills/create-lib-or-kit-project/SKILL.md`).
- Runtime dependencies are `workspace:*` (or peer); any other dependency must use a `catalog:` version.

## Verification (repo root)

```sh
pnpm --filter <package> run lint
pnpm --filter <package> run check-types
pnpm --filter <package> run build
```
