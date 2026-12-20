---
name: kit-docs-sync
description: Use whenever you add, rename, remove, or materially change a Module or Renderer in any kit/ project (kitModuleEssential, kitRendererEssentialReact, kitBlockEssential), or a kit itself. Keeps the kit README implementation lists, barrels, key enums and registration in sync.
---

# kit-docs-sync

A Module or Renderer change in `kit/` is not done until its catalogue entries are updated. Run this checklist at the
end of the change, before reporting completion.

## Module (`kit/kitModuleEssential`)

New Module shapes: `create-module` skill.

1. Files live in `src/interface/<name>/`: `Module<Name>.ts`, `Module<Name>Dto.ts`, `Module<Name>Payload.ts`, `index.ts`
   (`export type *` for each).
2. `src/interface/index.ts` exports `./<name>` (alphabetical).
3. `README.md` — add / fix / remove the bullet in the **Modules** list: folder name, `Module<Name>`, one sentence of
   purpose. Mention notable payload properties only.
4. If the Module gets a concrete class (`src/module/<name>/createModule<Name>.ts`), add its key to
   `src/enumerable/KeyModuleEssential.ts` and register it in `src/registerProvidableConstructors.ts`. Keep its state in
   the payload (`state-in-modules` skill).

## Renderer (`kit/kitRendererEssentialReact`)

1. Files live in `src/renderer/<name>/` (model on `text/`): `Renderer<Name>Alias`, `Renderer<Name>Snapshot`,
   `Renderer<Name>Props`, `Renderer<Name>Component.tsx`, `createRenderer<Name>.tsx`, `index.ts` (+ `.module.css`,
   `<name>.constant.ts` when needed).
2. `src/renderer/index.ts` exports `./<name>` (alphabetical).
3. `src/enumerable/KeyRendererEssential.ts` has the new key.
4. `src/registerProvidableConstructors.ts` registers `createRenderer<Name>(createRendererReactBase(baseRenderer))`
   under that key.
5. `README.md` — add / fix / remove the bullet in the **Implementations** list: key, what it displays, the Module it
   is bound to and the alias name.

## Always

- Run `pnpm exec eslint --fix src`, `pnpm exec tsc --noEmit -p tsconfig.json` (and `pnpm exec stylelint "src/**/*.css"`
  for Renderers) in the touched kit; fix everything.
- A new kit or a changed kit purpose → update the member table in `kit/README.md` and the registration table in
  `kit/AGENTS.md`.
- Stale "no implementations yet" notes in the kit's `README.md` or `src/index.ts` must be removed.
