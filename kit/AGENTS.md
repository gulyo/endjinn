# AGENTS.md — kit projects

> Kit-specific rules for the projects in this folder. The root
> [`AGENTS.md`](../AGENTS.md) **still applies in full** (global style, ESLint
> rules, version governance, barrels, file naming, …) — this file only adds
> the kit-specific details.

## What is a kit

A `kit` is a project that implements frequently used EnDjinn elements — like
`Block`, `Module`, and in the future `Renderer`, … — as the **specific
implementations** of the more generic "interfaces" / "base classes" / "default
classes", which live in `lib/`. For example `ModuleTextInput` will be a
descendant of `ModuleDefault`.

Unlike `lib/` (generic building blocks, contracts and base classes), kits ship
concrete, ready-to-use implementations.

## Current kits + registration map

The member list (which kits exist, what each implements) lives in the [`README.md`](./README.md) member table.
The agent-relevant part — where each kit's implementations must register:

| Project                        | Registered into                                   |
|:-------------------------------|:--------------------------------------------------|
| `kit-block-essential`          | `Registry<Block>` — `ProviderName.BLOCK`          |
| `kit-module-essential`         | `Registry<Module>` — `ProviderName.MODULE`        |
| `kit-renderer-essential-react` | `Registry<Renderer>` — `ProviderName.RENDERER`     |
| `kit-trigger-essential`        | `Provider<Trigger>` — `ProviderName.TRIGGER`      |

## Non-negotiables

1. **Kits count as libraries.** `eslint.config.ts` uses
   `@endjinn/eslint/library`; the tsconfigs extend
   `@endjinn/typescript/library.json`. Dual Node.js / browser: no Node globals.
2. **Always Vite.** Every kit bundles with Vite in library mode (`vite.config.ts` mirrors `lib/engine/vite.config.ts` —
   `es` format,
   workspace runtime dependencies kept external via `package.json`, sourcemap).
3. **Always npm-publishable.** Each kit's `package.json` must stay publish-ready (see the current kits for the exact
   shape): `0.1.0`-style version, MIT
   license, `type: module`, `exports` with the custom `@endjinn/source`
   condition, `files: ["dist"]`, `sideEffects: false`, `repository`,
   `private: false`.

## React kits

`kit-renderer-essential-react` is a React kit: `react` / `react-dom` are `peerDependencies` (`catalog:`, also in
`devDependencies` for local checks), never bundled. Its `vite.config.ts` externalizes peers **and their subpaths**
(`react/jsx-runtime`, `react-dom/client`); `tsconfig.json` extends `@endjinn/typescript/library-react.json` and
`eslint.config.ts` uses `@endjinn/eslint/react`. Consuming apps must list the React peers (and subpaths) in
`publishLib`'s `peers`.

The same holds for the other third-party runtimes of a kit (`react-markdown`, `remark-gfm`, `remend` in the React
kit): they are `peerDependencies` (+ `devDependencies`), every consuming app lists them in its `devDependencies`, and
`publishLib` bundles them into `dist/peer/` and the import map. The plugin needs each peer to resolve from the app (CommonJS and ESM-only packages both work).

### Modules

New Module types (payload / Module / Dto trio, optional `createModuleX` class): **`create-module`** skill
(`.agents/skills/create-module/SKILL.md`).

### Renderers and Layouts

Renderers implement `renderContent` (never `render`), style with CSS modules and the `--edj-*` variables (no global CSS),
and are registered under `KeyRendererEssential`. Procedure: **`create-react-renderer`** skill
(`.agents/skills/create-react-renderer/SKILL.md`). Layouts (Renderers owning `Area`-s, concept in
[`lib/interface/README.md`](../lib/interface/README.md)): **`create-layout`** skill.

## Project layout and `ProvidableLibrary`

Every kit mirrors `lib/engine`. Exact file shapes, the `ProvidableLibrary` entry point
(`registerProvidableConstructors` + default export) and the docs to update: **`create-lib-or-kit-project`** skill
(`.agents/skills/create-lib-or-kit-project/SKILL.md`). Concrete kit classes use the Providable implementation pattern
and are registered in the kit's `registerProvidableConstructors`: **`providable-implementation`** skill.
Runtime dependencies are `workspace:*`; any other dependency must use a `catalog:` version.

## Current state

- `kit-module-essential` has its first Module **class**, `markdown` (`createModuleMarkdown`, key
  `KeyModuleEssential.MARKDOWN`): it extends the `Module` registered under the default key, so its
  `registerProvidableConstructors` must run after the state library's (see `tutorial/step/step001/src/initEngine.ts`).
- `kit-block-essential` has no implementations yet; its `registerProvidableConstructors` is the prepped no-op shown
  above.
- **State:** kit classes and Renderers keep (almost) no local state - the state lives in Module payloads. See the
  `state-in-modules` skill (`.agents/skills/state-in-modules/SKILL.md`).

## Verification (repo root)

```sh
pnpm --filter @endjinn/kit-block-essential --filter @endjinn/kit-module-essential run lint
pnpm --filter @endjinn/kit-block-essential --filter @endjinn/kit-module-essential run check-types
pnpm --filter @endjinn/kit-block-essential --filter @endjinn/kit-module-essential run build
```
