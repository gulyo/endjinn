# lib — EnDjinn libraries

Reusable, generic TypeScript libraries: the building blocks, contracts, base classes, and shared types of the
EnDjinn ecosystem. Unlike the concrete, ready-to-use kits in [`../kit`](../kit), `lib` packages define the "generic
side" — interfaces, base classes, and default classes — that everything else builds on.

All `lib` packages are dual Node.js / browser, bundle with Vite in library mode, and are always kept ready to be
published to npm. Rules for working in `lib` projects: [`AGENTS.md`](./AGENTS.md).

## Members

| Package                                                  | Purpose                                                                                                                       |
| -------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| [`@endjinn/communication-rxjs`](./communicationRxJs)     | RxJS-backed implementation of EnDjinn's `communication` contracts — `Source` / `Observable` built directly on RxJS operators. |
| [`@endjinn/courier-network`](./courierNetwork)           | Couriers that send Messages over the network and feed the returned Commands to the Engine (HTTP, SSE, NDJSON stream).                       |
| [`@endjinn/dependency-injection`](./dependencyInjection) | Dependency-injection runtime that registers and provides `Providable` instances, incl. the generic `Module` base classes.     |
| [`@endjinn/devtools`](./devtools)                        | Page side of the EnDjinn DevTools: a Courier that bridges an Engine to the DevTools browser extension.                        |
| [`@endjinn/design`](./design)                            | Design-system primitives — CSS variables and theme tokens for the ecosystem.                                                  |
| [`@endjinn/engine`](./engine)                            | The core engine: the runtime that drives EnDjinn web applications, incl. the generic `Block` and `Renderer` base classes.                    |
| [`@endjinn/interface`](./interface)                      | Shared types and DTOs — the monorepo's one canonical source of interfaces, published with JSON schemas.                       |
| [`@endjinn/serialization`](./serialization)             | Engine snapshots: tree traversal, structure / full serialization and rebuild from a snapshot (in progress).                   |
| [`@endjinn/state-redux`](./stateRedux)                   | Redux-backed state-management primitives wrapped in EnDjinn's `Providable` model.                                             |
| [`@endjinn/util`](./util)                                | Small, cross-cutting utility helpers used across the ecosystem.                                                               |
