# @endjinn/interface — source map

Other projects import their types from here so the definitions stay in a
single place:

```ts
import type { /* your types *\/ } from "@endjinn/interface";
```

Conventions:

- dual Node.js / browser compatibility (`@endjinn/typescript/library`,
  `lib: ["es2022", "dom"]` — no Node globals, no browser-only assumptions
  where avoidable);
- ESM + `.d.ts` output in `dist/`, built with the repo's TypeScript 7.

## Folders

Each folder is a barrel (`index.ts`); import from the package root.

| Folder                                 | Contents                                                                                                    |
| -------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| [`communication`](./communication)     | `Source` / `Observable` / `Subscription` contracts and life-cycle DTOs.                                     |
| [`control`](./control)                 | Commands (logic → Engine): `CommandFrame`, `CommandType`-specific DTOs, `askRenderer`.                      |
| [`design`](./design)                   | CSS variable and theme types of the design system.                                                          |
| [`engine`](./engine)                   | `Engine`, `Block`, `Processor`, `Instructor` — the runtime contracts.                                       |
| [`enumerable`](./enumerable)           | Enums (`CommandType`, `MessageType`, `ProviderName`, `LifeCycleEventType`, design vocabularies).            |
| [`injection`](./injection)             | `Provider`, `Registry`, `Providable`, `ProvidableLibrary`, `LogicLibrary`, `DomainArgs`, address providers. |
| [`messaging`](./messaging/README.md)   | Messages and Couriers (Engine → logic). Interfaces only so far.                                             |
| [`render`](./render)                   | `Renderer`, `Renderable`, `Layout`, `Area` (see the package README, "Layouts and Areas").                   |
| [`stateManagement`](./stateManagement) | `Module` and `Primitive`: state lives in Module payloads (`state-in-modules` skill).                        |
| [`structure`](./structure)             | `Alias`, `Manager`, `PathTree` / `TreeNode`: how elements are addressed and nested.                         |
| [`util`](./util)                       | Small shared type helpers (`AliasRenderableMap`).                                                           |
