# test — test projects

Vitest projects that verify the EnDjinn packages. They are built with the monorepo's tooling and **never published**.
Rules for working in `test` projects: [`AGENTS.md`](./AGENTS.md).

## Members

| Project         | Package     | Purpose                                                                                                                  |
| --------------- | ----------- | ------------------------------------------------------------------------------------------------------------------------ |
| [app](./app)    | `@test/app` | Tests of the applications in [`../app`](../app): the MCP proxy's Engine and MCP endpoints, over real HTTP; the DevTools extension's relay classes, with fake ports.                |
| [lib](./lib)    | `@test/lib` | Tests of the libraries in [`../lib`](../lib): Providers, Providables, Processors and the basic (non-kit) Couriers.       |
