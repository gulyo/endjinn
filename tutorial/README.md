# tutorial — demonstration apps

Tutorial app projects that demonstrate how to use the EnDjinn ecosystem. They are built with the monorepo's
tooling but **never published to npm** — prefer `tutorial/` over `app/` for app-like code (`app/` is reserved
for real applications and has no projects yet).

Rules for working in `tutorial` projects: [`AGENTS.md`](./AGENTS.md).

## Members

| Project          | Package           | Purpose                                                                                                                                                                                                                            |
|------------------|-------------------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| [entry](./entry) | `@tutorial/entry` | The canonical consumer: wires `@endjinn/design`, `@endjinn/communication-rxjs`, `@endjinn/state-redux`, `@endjinn/engine`, and the provider system together, and shows the supported `registerProvidableConstructors` call shapes. Its UI is a React app (menu bar + design-system popover). |
