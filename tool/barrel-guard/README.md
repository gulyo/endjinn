# @endjinn/barrel-guard

An MCP server (stdio) that checks and repairs the monorepo's **barrel rules** (root `AGENTS.md`, rules 6 and 9):

- code used outside its folder is exported from that folder's `index.ts` and imported through it;
- every file except barrels and `*.constant.ts` files exports exactly one thing.

It is registered for Claude Code in the root `.mcp.json` as `barrel-guard` and started from the project root with
`pnpm exec tsx tool/barrel-guard/src/main.ts`. Stdout carries the MCP protocol, so nothing else may print there.

## Tools

| Tool                  | Input                       | What it does                                                                                                                                                                          |
| --------------------- | --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `check_barrels`       | `root?`                     | Lists imports and `export … from` that reach into another folder without using its barrel, or that spell the barrel file out (`../calc/index`).                                       |
| `fix_barrels`         | `root?`, `apply?` (boolean) | Adds the missing entries to the barrel (creating it if needed) and rewrites the import to the bare folder (`<folder>`, never `<folder>/index`). **Dry run unless `apply` is `true`.** |
| `check_single_export` | `root?`                     | Lists files that export more than one name.                                                                                                                                           |

`root` is relative to the server's working directory and must stay inside it (default: the whole project).

## Rules the checker applies

- A reference is a violation when it resolves to a file in a **different folder** and that file is not a barrel
  (`index.ts` / `index.tsx`). The nearest barrel of the target folder is required.
- Barrels are imported as the **bare folder** (`../calc`); an explicit `/index` (or `/index.ts`) segment is a fixable violation.
- References to a file of a **parent folder** (typically a shared `*.constant.ts`) are allowed: a barrel import would
  create a cycle.
- Type-only names (interfaces, type aliases, `export type`) are re-exported with `export type { … }`, as
  `verbatimModuleSyntax` requires; existing `export { … } from "./X"` statements of the same kind are extended in place.
- Default, namespace, star and side-effect references are reported but never rewritten automatically (`fixable: false`
  with a `reason`).
- Only relative specifiers are examined; package imports and path aliases are ignored.

## Structure

| Folder          | Content                                                                      |
| --------------- | ---------------------------------------------------------------------------- |
| `src/analysis/` | TypeScript-AST parsing of imports/exports, module resolution, file scanning. |
| `src/check/`    | `BarrelChecker`, `SingleExportChecker` and their violation types.            |
| `src/fix/`      | `BarrelFixer`, in-memory barrel editing, specifier rewriting.                |
| `src/mcp/`      | The server, the three tools and the per-call `GuardSession`.                 |

The server parses with the classic TypeScript 6 API (`catalog:typescript-classic`), because the TypeScript 7 native
compiler has no JavaScript API (see `tool/AGENTS.md`, rule 4). Every tool call builds a fresh `GuardSession`, so no
cached parse result outlives the files it was read from.

## Commands

`pnpm test` (Vitest, fixture projects in a temp directory), `pnpm check-types`, `pnpm lint`, `pnpm build` (Vite SSR
bundle to `dist/`; the `.mcp.json` entry runs from source and does not need it).

## Known limits

The fixer does not detect import cycles that a new barrel import may create between sibling folders, and it does not
look for a "higher" barrel than the nearest one. Review `fix_barrels` dry runs before applying.
