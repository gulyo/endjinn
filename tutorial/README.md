# tutorial — demonstration apps

Tutorial app projects that demonstrate how to use the EnDjinn ecosystem. They are built with the monorepo's
tooling but **never published to npm** — prefer `tutorial/` over `app/` for app-like code (`app/` is reserved
for real applications and has no projects yet).

Rules for working in `tutorial` projects: [`AGENTS.md`](./AGENTS.md).

## Members

| Project          | Package           | Purpose                                                                                                                                                                                                                            |
|------------------|-------------------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| [entry](./entry) | `@tutorial/entry` | The canonical consumer: wires `@endjinn/design`, `@endjinn/communication-rxjs`, `@endjinn/state-redux`, `@endjinn/engine`, and the provider system together, and shows the supported `registerProvidableConstructors` call shapes. Its UI is a React app (menu bar + design-system popover). |
| [step](./step) | — | Folder of tutorial steps; each step is a `LogicLibrary` that takes (or creates) an `Engine` in `initLogic`, applies its logic on it, and returns it. Members: see its README. |
| [step001](./step/step001) | `@tutorial/step001` | First tutorial step (a `LogicLibrary`): `initEngine` provides the `Engine`; `initLogic` returns the passed one or creates it. |
| [step002](./step/step002) | `@tutorial/step002` | Second tutorial step: standalone; streams Markdown chunk by chunk (typing + fade-in) into a `markdown` Renderer. |
| [step003](./step/step003) | `@tutorial/step003` | Third tutorial step: standalone; `input` Renderers (text, number, checkbox, ...) whose `onChange` updates their Module. |
| [step004](./step/step004) | `@tutorial/step004` | Fourth tutorial step: standalone; three `input` Renderers and a `sendData` button that transmits their data. |
| [step005](./step/step005) | `@tutorial/step005` | Fifth tutorial step: standalone; a `layoutSingle` Layout and an HTTP Courier posting the Messages to `back005`. |
| [back](./back) | — | Folder of tutorial back-ends (Node.js / Express apps running the logic that controls an Engine); each serves a step. Members: see its README. |
| [back005](./back/back005) | `@tutorial/back005` | Back-end of step 005: an Express endpoint accepting the Messages of its HTTP Courier. |
