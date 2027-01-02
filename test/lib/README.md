# @test/lib

Vitest tests of the libraries in [`lib/`](../../lib). Run them with `pnpm --filter @test/lib test` (or `pnpm test` at
the repo root). The libraries are resolved to their TypeScript source (`@endjinn/source` condition), no build needed.

## Coverage

| Folder                                         | Library                         | What is tested                                                                                                                                    |
| ---------------------------------------------- | ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| [`src/dependencyInjection`](./src/dependencyInjection) | `@endjinn/dependency-injection` | Providers (`ProviderBase`, `RegistryBase`, `ContainerProvider`, `BuilderContainerProvider`), Providables (`ProvidableBase`, `TaggedDefault`, `ManagerDefault`, `withSource`), registration. |
| [`src/engine`](./src/engine)                   | `@endjinn/engine`               | Processors (create / update / delete Renderables, Renderers, Triggers, purge, debug), `InstructorDefault`, default Processor list, Couriers (`base`, `direct`, `debug`) and Engine transmission. |
| [`src/courierNetwork`](./src/courierNetwork)   | `@endjinn/courier-network`      | `MessageEnvelopeParser`, `CommandUnwrapper`, `NdjsonParser`, `SseParser`, and the HTTP / SSE / stream Couriers (with `fetch` stubbed).             |
| [`src/devtools`](./src/devtools)               | `@endjinn/devtools`             | `CourierDevtools`: posting Messages to the bridge, filtering panel requests, releasing the bridge (with `window` stubbed).                        |
| [`src/serialization`](./src/serialization) | `@endjinn/serialization` | `TreeNodeDefault` iteration, `TreeTraversal` (order, context, skipping), node `structure()` / `serialize()`, `Engine.structure()` / `Engine.serialize()` snapshots, `SnapshotCommandTranslator`, `EngineBuilder` round trip (incl. Layout Areas) and `SYSTEM_RESTORED`. |

Not covered (yet): dedicated tests of `ProcessorAssignRendererToArea` (it only runs through the `EngineBuilder` round
trip, with the dummy Layout), `@endjinn/state-redux`, and the kits.

## Support

`src/support` holds the shared fixtures: `createTestProviders` (fully registered, fresh Providers), `createTestEngine`
(Engine with the default Processors), `provideProcessor` (a single Processor to call directly), Command / Message /
envelope factories, `silenceLogger`, and a dummy Layout: `createTestLayout` (the `TestLayout` contract, Areas
`TEST_LAYOUT_AREAS`, no rendering), registered by `createTestProviders` under `TEST_LAYOUT_KEY` (`registerTestLayout`),
so Layouts and their Areas can be tested without a kit.
