# AGENTS.md — app

Rules for the applications in `app/`. Global rules: [`../AGENTS.md`](../AGENTS.md).

- **Applications, not libraries**: app projects are `"private": true`, scoped `@app/<name>`, and are never imported by
  `lib/`, `kit/` or `tutorial/` projects. Reusable code belongs in `lib/`.
- **Generic**: an app serves any EnDjinn project (tutorial back-ends and live projects alike). Project-specific logic
  stays in the project that needs it.
- **Node apps** follow the `tutorial/back` shape: Express, `@endjinn/typescript/back.json`, `@endjinn/eslint/node`,
  Vite build, `tsx watch --conditions=@endjinn/source` for `dev`.
- **Tests** live in the test section ([`../test`](../test)), never inside the app.
- **New project**: add a row to the member table in [`README.md`](./README.md) in the same change.
