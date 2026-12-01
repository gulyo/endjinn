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
├── kit/                  # Kit projects — concrete implementations of the
│   │                     # frequently used generic Endjinn elements from `lib/`
│   │                     # (e.g. `Block`, `Module`). Kits count as libraries;
│   │                     # all details in `kit/AGENTS.md`.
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
- **Runtime**: Node latest LTS. `tsc` runs on TypeScript 7 (native compiler);
  the lint toolchain uses classic TS 6 (`catalogs.typescript-classic`).
- **Style** (all three stay synchronized):
  `@endjinn/prettier` (index.ts) ≡ `@endjinn/eslint` (prettier/prettier
  rule) ≡ root `.editorconfig`:
  tabs (width 2), double quotes, 120 columns, LF, trailing commas,
  final newline.
- **TypeScript files**: max **200 lines of code** per file (imports and
  comments excluded — enforced by the `endjinn/ts-file-length` rule).
- **Typed configs**: shared tooling configs are TypeScript (`tool/eslint/*.ts`, `tool/prettier/index.ts`).
- **Kit projects** (in `kit/`) count as libraries — all details in
  **`kit/AGENTS.md`**.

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
7. Use a bundler for projects by default. The default bundler for projects is Vite.
8. Prefer classes to tons of functions, and follow SOLID principles
9. Each exported class, exported interface, exported function has its own file. (named after the exported thing)
10. Put constants into "<topic>.constant.ts" files

### Css

1. **Stylesheets instead of inline style.** ALWAYS use style sheets for style definitions! Don't add style directly to
   HTML os TypeScript.
2. **Use css variables from the design system.** When writing or modifying style sheet, use variables. The accessible
   variables are defined in
   the @lib/interface/src/design folder. If you think introducing a new variable was necessary, consult with the user.
3. **Prefer relative units** ALWAYS use relative size and length units, like `em`, `rem`, or `vh`, `vw`. You may use `%`
   as well.

## Generating JSON schemas (@endjinn/vite-plugin-json-schema)

Projects that want to publish their DTO types as JSON schemas (e.g. `lib/interface`) wire
into the `@endjinn/vite-plugin-json-schema` Vite plugin, which during `vite build` emits into
the build output (default: `dist/`):

- `<file>.schema.json` per matched source file
- `dto_schema.json` — all generated schema entries, aggregated
- `dto_schema.ts` — an importable view of `dto_schema.json` (exports `schemas`, `byName`, `definitions`)

### How to adopt it in a project

1. **Add the plugin** to the project's `package.json` devDependencies (workspace package, no catalog entry
   needed): `"@endjinn/vite-plugin-json-schema": "workspace:*"`.
2. **Register it in `vite.config.ts`** with the `include` glob of the DTO files to generate from (default `dto_schema`
   base output name can be changed with the `name` option):

   ```ts
   import jsonSchema from "@endjinn/vite-plugin-json-schema";
   import { defineConfig } from "vite";

   export default defineConfig({
       plugins: [jsonSchema({ include: "./src/**/*Dto.ts" })],
       // …build config
   });
   ```

3. **Type-check the config.** The plugin ships raw `.ts` whose internal `.ts`-extension imports only
   type-check with `allowImportingTsExtensions`. Since that flag must stay out of the project's main
   `tsconfig.json` (it would leak into `src/`), create a **`tsconfig.schema.json`** in the project root:

   ```json
   {
	   "$schema": "https://json.schemastore.org/tsconfig",
	   "extends": "./tsconfig.json",
	   "compilerOptions": {
	       "allowImportingTsExtensions": true
	   },
	   "include": ["vite.config.ts"]
   }
   ```

   and a script that checks both projects, e.g. `"check-types": "tsc -p tsconfig.json && tsc -p tsconfig.schema.json"`.
4. **Expose the generated outputs** in the project's `package.json` `exports` map (no `files` change needed
   when `dist` is already published):

   ```json
   "exports": {
       ".": {
           "@endjinn/source": "./src/index.ts",
           "types": "./dist/index.d.ts",
           "import": "./dist/index.js"
       },
       "./dto_schema": {
           "types": "./dist/dto_schema.ts",
           "import": "./dist/dto_schema.ts"
       },
       "./dto_schema.json": "./dist/dto_schema.json"
   }
   ```

   Consumers then import from the package root subpaths:
   `import { schemas } from "@endjinn/interface/dto_schema";`
   or `import raw from "@endjinn/interface/dto_schema.json" with { type: "json" };`

Schemas are (re)generated on every `vite build`; a `dist/` cleanup removes them too. See
`tool/vite-plugin-json-schema/README.md` for all options (`include`, `name`, `types`, `generator`).
