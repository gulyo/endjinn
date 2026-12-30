# AGENTS.md — test

Rules for the test projects in `test/`. Global rules: [`../AGENTS.md`](../AGENTS.md).

- **Test framework**: every test project uses [Vitest](https://vitest.dev) (`vitest` from `catalog:`). Run with
  `pnpm --filter <package> test`, or `pnpm test` at the root (`turbo run test`).
- **Never published**: test projects are `"private": true`, scoped `@test/<name>`.
- **Sources, not builds**: tests resolve workspace libraries to their TypeScript source through the
  `@endjinn/source` export condition (`vitest.config.ts`), so no `build` is needed before testing.
- **Lint and types**: tests obey the same ESLint rules and `tsc` settings as the rest of the repo
  (`pnpm --filter <package> run lint` / `run check-types`). Never disable rules to make a test pass.
- **Test files**: `<Subject>.test.ts` next to the other tests of its area, mirroring the library's folder names. Tests
  export nothing. Shared fixtures live in the project's `src/support/` (one export per file, barrel `index.ts`).
- **Known bugs**: a reproduced, not yet fixed library bug is kept as `it.fails(...)` with the bug in its name, so the
  suite turns red the moment it is fixed (and the marker can be removed).
- **New project**: copy `test/lib`, rename, and add a row to the member table in [`README.md`](./README.md).
