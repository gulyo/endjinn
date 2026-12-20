---
name: create-module
description: Use when adding a new Module type to kit/kitModuleEssential - the payload / Module / Dto interface trio, extending ModulePrimitivePayload, JSON-serializable values, and when a concrete class (createModuleX) is needed. Catalogue sync is the kit-docs-sync skill.
---

# create-module

Modules hold state in their **payload** (`state-in-modules` skill). Most Modules in `kit/kitModuleEssential` are
**interfaces only**: the Module registered under the default key (e.g. the Redux one) is used as is, and the Renderer
reads and updates the payload. Model on `src/interface/input/` (extends primitive) or `src/interface/image/`.

## Interface-only Module (`src/interface/<name>/`)

1. `Module<Name>Payload.ts` - the state. Extend `ModulePrimitivePayload` when the Module has a value + label. Every
   property is JSON serializable (no functions or `Date`; use `null` for "empty"). Doc comment on each property;
   optional properties mirror the HTML attribute they stand for, and the Renderer owns the defaults.
2. `Module<Name>.ts` - `interface Module<Name> extends Module<Module<Name>Payload>` with
   `readonly dto: Module<Module<Name>Payload>["dto"]`.
3. `Module<Name>Dto.ts` - `type Module<Name>Dto = Module<Module<Name>Payload>["dto"]`.
4. Enumerations used by the payload get their own file (`Module<Name>Type.ts`).
5. `index.ts` with `export type *` per file; add `export * from "./<name>"` to `src/interface/index.ts` (alphabetical).

## Module with behaviour (`src/module/<name>/`)

Only when the Module needs operations beyond a payload update (e.g. `markdown`'s `commitChunk`):
`createModule<Name>(baseClass)` per the `providable-implementation` skill; key in `KeyModuleEssential`, registered in
`registerProvidableConstructors` (after the state-management library). Operations compute the new payload from the
current one in one synchronous step.

## Then

Run `kit-docs-sync` (README bullet, barrels, registration); the Renderer that displays it: `create-react-renderer`.
Verify in `kit/kitModuleEssential`: `pnpm exec eslint --fix src`, `pnpm exec tsc --noEmit -p tsconfig.json`.
