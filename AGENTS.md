# AGENTS.md — Global settings for AI agents and developers

> This file is the repo's agent/developer guide. It replaced the legacy
> dot-file (`.ai`); references to `.ai` in old documents are the same file.

Global context and non-negotiable rules for the EnDjinn monorepo. **Always** follow these in every change, without
exception.

Section-level rules and all package detail live one level down: the source of truth for a folder is its own
`AGENTS.md` / `README.md`.

## Project structure

```
endjinn/
├── lib/                  # Reusable TypeScript libraries (dual Node/browser, published) — lib/AGENTS.md
├── kit/                  # Concrete implementations of generic EnDjinn elements — kit/AGENTS.md
├── tool/                 # Shared tooling, the single source of truth — tool/AGENTS.md
├── tutorial/             # Tutorial apps demonstrating the ecosystem — tutorial/AGENTS.md
├── app/                  # Stand-alone applications (e.g. the MCP proxy) — app/AGENTS.md
├── test/                 # Test projects (Vitest, never published) — test/AGENTS.md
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
  the lint toolchain uses classic TS 6 (`catalogs.typescript-classic`) — see
  `tool/AGENTS.md`.
- **Style** (details in `tool/`): `@endjinn/prettier` ≡ `@endjinn/eslint` (prettier/prettier rule) ≡ root
  `.editorconfig`: tabs (width 2), double quotes, 120 columns, LF, trailing commas, final newline. All three must
  stay in sync (see `tool/AGENTS.md`).
- **TypeScript files**: max **200 lines of code** per file (imports and
  comments excluded — enforced by the `endjinn/ts-file-length` rule).
- **Kit projects** (in `kit/`) count as libraries — all details in **`kit/AGENTS.md`**.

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
9. Each exported class, exported interface, exported function has its own file. (named after the exported thing) In
   other words: ONLY ONE export is allowed per file. (The barrels and ".constant.ts" files are an exception to this
   rule).
10. Put constants into "<topic>.constant.ts" files
11. **Providable implementations follow the `createX(baseClass)` pattern** — a factory that extends the resolved base
    class and implements the additional interface(s); full rules in the `providable-implementation` skill.
12. Keep in mind you are working in a `pnpm`/`TurboRepo` monorepo with projects built with `Vite`. In case you need to
    make project structure related changes (like writing a `Vite` plugin, or creating a new project), rely on these
    tools as much as you can, keep custom code at minimum.
13. **Ask when unclear.** If a request is ambiguous, or something is missing that materially affects the result, ask the
    user clarifying questions before implementing. Do not guess silently.
14. **Keep kit catalogues in sync.** Adding, renaming or removing a Module or Renderer in a `kit/` project requires
    updating that kit's `README.md` implementation list (and the `KeyRendererEssential`-style key enum and
    `registerProvidableConstructors` for Renderers) in the same change. The `kit-docs-sync` skill
    (`.agents/skills/kit-docs-sync/SKILL.md`) automates the checklist.
15. **State lives in Module payloads.** Blocks, Module class implementations and Renderers keep as little local state as
    possible (preferably none): the full state is stored in the payloads of Modules, behind the state management.
    Only unserializable mechanics (timer handles, subscriptions, disposed flags) may stay local. The
    `state-in-modules` skill (`.agents/skills/state-in-modules/SKILL.md`) has the details.
16. **Real privates.** Use ECMAScript private members (`#name`) instead of the TypeScript `private` keyword for private
    fields and methods.
17. **Prefer skills over documentation.** Wherever a skill would make sense (a repeatable procedure, a checklist,
    exact file shapes), write it as a skill in `.agents/skills/` and only link to it from the docs, instead of
    expanding the `AGENTS.md` / `README.md` text.
18. **Maintain barrels with the `barrel-guard` MCP tool** (`tool/barrel-guard`, registered in `.mcp.json`). After
    adding, moving or renaming files, run `check_barrels` and `check_single_export`; fix violations with `fix_barrels`
    (dry run first, then `apply: true`). Use the `context7` MCP server for current library documentation.
19. **Providables are built by Commands.** Engine Providables (Modules, Blocks, Renderers, Triggers, Couriers,
    Interceptors, ...) are created and deleted through Commands handled by Processors (`CREATE_X` / `DELETE_X`), never
    by calling `engine.addX` / `provide` directly in setup code. Direct calls are for the Processors themselves and for
    unit tests of the low-level API.

### Css

1. **Stylesheets instead of inline style.** ALWAYS use style sheets for style definitions! Don't add style directly to
   HTML or TypeScript.
2. **Use css variables from the design system.** When writing or modifying style sheet, use variables. The accessible
   variables are defined in
   the @lib/interface/src/design folder. If you think introducing a new variable was necessary, consult with the user.
   **HARD RULE: never create new colors, color variables, lengths or length variables, and never hardcode literal
   colors or lengths** (no `#fff`, `hsl(0 0% 100%)`, `black`, ad-hoc `rem`/`px` values for spacing). The only exception
   is a value derived from existing variables through a CSS function (`hsla(var(--edj-color-…), 0.3)`,
   `calc(2 * var(--edj-length-x8))`, `color-mix(...)`). The design system must never be broken.
3. **Golden ratio by default.** When a space has to be divided into unequal parts, use the golden ratio through the
   `--edj-ratio-golden` variable (`Ratio.GOLDEN`, `1.618`), the larger part first, e.g. as flex-grow factors:
   `flex: var(--edj-ratio-golden) 1 0%` on the larger part, `flex: 1 1 0%` on the smaller one. `calc()` cannot
   produce `fr` units, so `calc(var(--edj-ratio-golden) * 1fr)` is invalid and drops the whole declaration. Deviate only
   deliberately.
4. **Prefer relative units** ALWAYS use relative size and length units, like `em`, `rem`, or `vh`, `vw`. You may use `%`
   as well.

## Skills (`.agents/skills/`, symlinked as `.claude/skills`)

Procedures live in skills, not in the docs - load the matching skill before starting that kind of task:

| Skill                         | Use for                                                                          |
|-------------------------------|----------------------------------------------------------------------------------|
| `create-lib-or-kit-project`   | New `lib/` or `kit/` package: file shapes, `ProvidableLibrary` entry, docs       |
| `providable-implementation`   | `createX(baseClass)` factories, `withSource`, registering in a Registry           |
| `create-module`               | New Module type in `kit/kitModuleEssential`: payload / Module / Dto shapes       |
| `create-react-renderer`       | React Renderers in the kit: `renderContent`, CSS modules, registration           |
| `create-network-courier`      | Network Couriers in `lib/courierNetwork`: return path, Source, parsers, registry |
| `create-system-warning`       | `SYSTEM_WARNING` Messages: new reason, payload subtype, transmitting from a Processor |
| `show-toast`                  | Adding the `toast` Renderer + `ModuleToast` to an Engine and sending Toasts to the user |
| `create-layout`               | Layouts / Areas                                                                  |
| `create-tutorial-step`        | New `tutorial/step/stepNNN`                                                      |
| `structure-modules-and-renderers` | Paths and nesting of generated Modules / Renderers: mirrored trees, order, names |
| `kit-docs-sync`               | Catalogue sync after any kit Module / Renderer change                            |
| `state-in-modules`            | Where state lives (Module payloads)                                              |

Project skills are tracked in git; the Redux Toolkit skills in that folder are gitignored symlinks into `node_modules`.

## Documentation policy

Documentation is **hierarchical**: each repo level gives a high-level overview and structure; the deeper you go, the
more local and granular the information gets.

| File        | Audience                 | Content                                                                  |
|-------------|--------------------------|--------------------------------------------------------------------------|
| `AGENTS.md` | AI agents and developers | **Rules** for working in that area: what must hold, gotchas, workflow    |
| `CLAUDE.md` | Claude Code agent        | **Link** for the AGENTS.md in the actual folder: `@AGENTS.md`            |
| `README.md` | humans and agents        | **What it is**: what the folder/package is, its structure, how to use it |

Three levels:

1. **Root** — this file + root `README.md`: overview, structure, global rules. No section- or package-level detail.
2. **Section** — `lib/`, `kit/`, `tool/`, `tutorial/`: each has an `AGENTS.md` and a `README.md`. The README carries the
   **member table** (one row per package: name + one-sentence purpose).
3. **Package** — each package under a section: always a `README.md`; an `AGENTS.md` only when it has
   package-specific rules or gotchas.

### Maintenance rules

1. **Member tables are hand-maintained.** Adding, renaming, or removing a package under a section requires updating
   that section's `README.md` member table **in the same change**. If a package's purpose or scope changes
   materially, fix its row. "Purpose" stays one sentence — detail belongs in the package's own README.
2. **Detail lives with the code.** Never accumulate package-level detail in the root `AGENTS.md` / `README.md` — it
   belongs in the package's folder. Section-specific rules belong in the section's `AGENTS.md`.
3. **Reserved sections stay at the root.** A section without projects remains a one-line description here. When the
   first project lands in one of them, create its `AGENTS.md` + `README.md` pair as part of the same change.
4. **Docs are part of "done".** A change that adds a package, changes a rule, or changes a package's purpose is
   incomplete until the owning folder's `AGENTS.md` / `README.md` (and the parent member table, rule 1) reflects it.
5. **Claude Code alias.** Whenever creating an `AGENTS.md` file, create a `CLAUDE.md` file next to it with the following
   content: `@AGENTS.md`. Add a new line at the end of the new file.
