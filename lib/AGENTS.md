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

## Providable implementation pattern

Implementations of `Providable` descendant interfaces (`Block`, `Module`, …) are **not standalone
classes**. They are created by a `createX` function that receives a registered implementation of a parent
interface as `baseClass` and returns a constructor implementing at least one additional interface:

```ts
export const createX = (baseClass: ProvidableConstructor<Parent>): ProvidableConstructor<Child> =>
	class X extends baseClass implements Child {
		declare public readonly dto: Child["dto"];
		// ...
	};
```

Rules:

- The anonymous class uses **only public members** of the `baseClass` (`dto`, `sysArgs`,
  `translateAddressProvider`, `instruct`, `pUid`, …) — never its protected members.
- The return type is `ProvidableConstructor<Child>`, which keeps the anonymous class's protected members out
  of the declaration emit.
- `baseClass` is obtained by resolving a registered implementation —
  `providers[ProviderName.PARENT].resolve(address)` — inside `registerProvidableConstructors`, which then
  registers `createX(baseClass)` under the child's `ProviderName`.

Canonical example: `lib/dependencyInjection/src/state/createModuleDefault.ts` (also
`lib/engine/src/block/createBlockBase.ts` and `createEngineDefault.ts`).

## The `withSource` mixin

Interfaces that extend `Source` — `Renderable`, and with it `Module` and `Block` — get their `Source`
members (`next`, `observable`) from the `withSource` mixin
(`lib/dependencyInjection/src/communication/withSource.ts`) instead of re-implementing them:

```ts
export const createModuleBase = (baseClass: ProvidableConstructor<TreeNode>): ProvidableConstructor<Module> =>
	class ModuleBase extends withSource(baseClass) implements Module {
		// ...
	};
```

Rules:

- `withSource(baseClass)` wraps the base class and returns `ProvidableConstructor<TBase & Source>`; the mixin
  delegates to a `ProviderName.SOURCE` instance created from `sysArgs`.
- The same declaration-emit rule applies as to `createX`: the class body relies on public `Providable` members
  only, and the returned constructor is typed with the public contract.
- Every `createX` that must satisfy `Source` builds on it — `createModuleBase`, `createBlockBase`, `createRendererBase`, and
  `createModuleRedux` are the current users.

## Project layout

```
lib/<package>/
├── src/
│   ├── <Thing>.ts                     # one file per exported class / interface / function
│   └── index.ts                       # barrel
├── eslint.config.ts                   # `@endjinn/eslint/library`
├── package.json
├── README.md
├── tsconfig.json                      # extends `@endjinn/typescript/library.json`, noEmit
├── tsconfig.build.json                # emitDeclarationOnly → `dist/`
└── vite.config.ts
```

Runtime dependencies are `workspace:*` (or peer); any other dependency must use a `catalog:` version (see the root
AGENTS.md version-governance rule).

## Verification (repo root)

```sh
pnpm --filter <package> run lint
pnpm --filter <package> run check-types
pnpm --filter <package> run build
```
