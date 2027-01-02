# AGENTS.md — app

Rules for the applications in `app/`. Global rules: [`../AGENTS.md`](../AGENTS.md).

- **Applications, not libraries**: app projects are `"private": true`, scoped `@app/<name>`, and are never imported by
  `lib/`, `kit/` or `tutorial/` projects. Reusable code belongs in `lib/`.
- **Generic**: an app serves any EnDjinn project (tutorial back-ends and live projects alike). Project-specific logic
  stays in the project that needs it.
- **Node apps** follow the `tutorial/back` shape: Express, `@endjinn/typescript/back.json`, `@endjinn/eslint/node`,
  `tsx watch --conditions=@endjinn/source` for `dev`, but build with a **Vite SSR build** (`build.ssr: "src/index.ts"`,
  `target: "node24"`), not `defineLibraryConfig`: the library build targets browsers and stubs Node built-ins
  (`node:fs`, `node:crypto`, ...), which breaks the bundle at runtime.
- **Opt-in builds**: apps that are not part of the regular pipeline (the DevTools browser extension) have no `build`
  script, so `pnpm build` / `turbo run build` skip them; they get a dedicated script (e.g. `build:extension`), a
  matching task in `turbo.json` (`dependsOn: ["^build"]`) and a root `package.json` script (`build:devtool`).
- **Source exports for tests**: `main` starts the app, so tests import side-effect-free modules through
  `@endjinn/source` subpath exports of the package (`"./<folder>": { "@endjinn/source": "./src/<folder>/index.ts" }`).
- **Tests** live in the test section ([`../test`](../test)), never inside the app.
- **New project**: add a row to the member table in [`README.md`](./README.md) in the same change.
