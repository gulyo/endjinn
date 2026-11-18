# AGENTS.md — Global settings for AI agents and developers

> This file is the repo's agent/developer guide. It replaced the legacy
> dot-file (`.ai`); references to `.ai` in old documents are the same file.

Global context and non-negotiable rules for the Endjinn monorepo. **Always** follow these in every change, without
exception.

## Project structure

```
endjinn/
├── lib/                  # Reusable TypeScript libraries (ESM + .d.ts)
│   └── */                # dual Node/browser (tool/eslint: library)
├── tool/                 # Shared tooling packages (single source of truth)
│   ├── eslint/           # @endjinn/eslint                      — shared ESLint flat configs (TS)
│   ├── prettier/         # @endjinn/prettier                    — shared Prettier config (TS)
│   ├── typescript/       # @endjinn/typescript                  — shared tsconfig presets (JSON)
│   └── vite-plugin-json-schema/ # @endjinn/vite-plugin-json-schema — Vite plugin that generates JSON
│   │                         # schemas (ts-json-schema-generator) for matched TypeScript files
├── tutorial/             # Tutorial app projects demonstrating the ecosystem
│   │                     # (built, not published; e.g. @tutorial/entry — Vite)
│   ├── */                # app-type: Node.js (tool/eslint: node, typescript: node),
│   │                     # React + Vite (tool/eslint: react), Angular (tool/eslint: angular)
├── app/                  # Reserved for applications (built, not published) —
│   └── */                # likely unused: endjinn is a framework solution;
│                         # app-like projects live in tutorial/ instead
├── test/                 # Throwaway/test projects (no publishing, no catalog pins)
├── pnpm-workspace.yaml   # workspaces + version catalogs (package versions live HERE)
├── turbo.json            # Turborepo pipelines
├── .editorconfig         # editor rules, synchronized with @endjinn/prettier
├── AGENTS.md             # this file (replaces the legacy `.ai` dot-file)
└── package.json          # @endjinn/main (root, private)
```

## Global settings

- **Package manager**: pnpm 12; add dependencies with `catalog:` versions.
  New shared versions go into `catalog:` / `catalogs:` in
  `pnpm-workspace.yaml`, never as ad-hoc ranges in package manifests.
- **Runtime**: Node 24 LTS. `tsc` runs on TypeScript 7 (native compiler);
  the lint toolchain uses classic TS 6 (`catalogs.typescript-classic`).
- **Style** (all three stay synchronized):
  `@endjinn/prettier` (index.ts) ≡ `@endjinn/eslint` (prettier/prettier
  rule) ≡ root `.editorconfig`:
  tabs (width 2), double quotes, 120 columns, LF, trailing commas,
  final newline.
- **TypeScript files**: max **200 lines of code** per file (imports and
  comments excluded — enforced by the `endjinn/ts-file-length` rule).
- **Typed configs**: shared tooling configs are TypeScript (`tool/eslint/*.ts`, `tool/prettier/index.ts`).

## Rules

1. **Always satisfy ESLint.** Code is not done until it passes
   `pnpm exec eslint --fix .` (each project's eslint.config.ts, built on
   `@endjinn/eslint`) with **zero errors**. Never silence, disable, or
   downgrade rules to make them pass — fix the code. `eslint-disable`
   comments are only acceptable with a justification comment explaining why
   the rule is wrong for that line, and require review.
2. **Respect the shared tooling.** Do not create local `.prettierrc*`,
   `eslintrc*`, or per-project tsconfig presets when
   `@endjinn/prettier` / `@endjinn/eslint` / `@endjinn/typescript` already
   provide one. Projects extend the shared presets and add project-specific
   overrides next to them.
3. **Keep the trio in sync.** When the style changes, update
   `tool/prettier/index.ts`, the `prettier/prettier` rule in
   `tool/eslint/base.ts`, and the root `.editorconfig` together.
4. **Version governance.** One version per package across the monorepo via
   the pnpm catalogs. Do not add a dependency unless a catalog entry
   exists or is added to `pnpm-workspace.yaml` in the same change.
5. **Read before write.** When in doubt, the source of truth is the code:
   `tool/*/README.md` and the presets themselves describe the exact rules
   in force.
6. Projects use TypeScript barrels. When generating code used outside of the current folder, export
   the published functions, classes, interfaces from the "index.ts" in the folder.
   When importing, use the highest level import possible.

### Css

1. **Stylesheets instead of inline style.** ALWAYS use style sheets for style definitions! Don't add style directly to
   HTML os TypeScript.
2. **Use css variables from the design system.** When writing or modifying style sheet, use variables. The accessible
   variables are defined in
   the @lib/interface/src/design folder. If you think introducing a new variable was necessary, consult with the user.
3. **Prefer relative units** ALWAYS use relative size and length units, like `em`, `rem`, or `vh`, `vw`. You may use `%`
   as well.
