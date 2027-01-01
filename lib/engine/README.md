# @endjinn/engine

Core engine logic for the EnDjinn ecosystem.

The package contains the runtime engine that drives EnDjinn web applications.
Shared types come from [`@endjinn/interface`](../interface).

## Usage

In each consuming project's `package.json`, add it as a workspace dependency:

```json
{
	"dependencies": {
		"@endjinn/engine": "workspace:*"
	}
}
```

Then import the engine:

```ts
import { /* engine */ } from "@endjinn/engine";
```

## Processors

Commands are handled by Processors, registered by `registerProvidableConstructors` under `KeyProcessor` and listed
by `getDefaultProcessorList`:

- `createRenderable` — `CREATE_BLOCK` / `CREATE_MODULE`;
- `createRenderer` — `CREATE_RENDERER`. When the parent Renderer is a Layout (`isLayout` type guard in
  `control/typeguard`) and the Command specifies `area` or `weight`, it instructs an `ASSIGN_RENDERER_TO_AREA` Command;
- `assignRendererToArea` — `ASSIGN_RENDERER_TO_AREA`: finds the parent Layout of `path` and calls its
  `assignRendererToArea`; ignored when the parent is not a Layout;
- `createTrigger` — `CREATE_TRIGGER`: creates a Trigger and adds it to the Engine's Trigger forest (`Engine.triggers`);
- `deleteRenderable` — `DELETE_RENDERABLE`: disposes the Renderable (Module or Block) at `path` (and its sub-tree); an invalid path transmits a
  `SYSTEM_WARNING` Message (`INVALID_PATH`, payload: the path, plus the `pUid` and type of the Command);
- `deleteRenderer` — `DELETE_RENDERER`: disposes the Renderer at `path` (and its sub-tree); the dispose handlers update the
  structure (parent's children, Manager, Layout Area entry); the watched Modules stay. An invalid path transmits a
  `SYSTEM_WARNING` Message like `deleteRenderable`;
- `deleteTrigger` — `DELETE_TRIGGER`: disposes the Trigger at `path` (and its sub-tree); dispose handlers update the
  structure; the watched Modules stay. An invalid path transmits a `SYSTEM_WARNING` Message like `deleteRenderable`;
- `purgeRenderer` / `purgeTrigger` — `PURGE_RENDERER` / `PURGE_TRIGGER`: instruct a `DELETE_RENDERABLE` Command for every distinct
  Renderable path of the `aliasMap` of the Renderer / Trigger at `path`; the Watcher disposes itself when its Renderables are
  gone; a Watcher with an empty `aliasMap` is deleted through `DELETE_RENDERER` / `DELETE_TRIGGER`. An invalid path transmits a `SYSTEM_WARNING` Message like `deleteRenderable`;
- `updateRenderable` — `UPDATE_RENDERABLE`;
- `debug` — logs every Command.

## Build

- source in `src/`, ESM output + `.d.ts` in `dist/`;
- the JavaScript is packaged with Vite (library mode, workspace dependencies
  kept external); the declarations are emitted by the repo's TypeScript 7 (`tsconfig.build.json`);
- dual Node.js / browser: no Node globals (`@endjinn/eslint/library` lints
  with `globals.browser` only).

## Messaging

`createCourierBase(baseClass)` (in [`src/messaging`](./src/messaging)) builds the base `Courier` constructor on top of
`withSource`. Its `transmit` defaults to forwarding the Message to `next`, so `observable` subscribers receive it.

`registerProvidableConstructors` registers two Couriers under `ProviderName.COURIER`, keyed by `KeyCourier`:

- `KeyCourier.DEBUG` (`createCourierDebug`) — logs every Message with `logger.debug`; forwards nothing.
- `KeyCourier.DIRECT` (`createCourierDirect`) — transmits nowhere, only feeds the Message to its own Source (`next`).

The Engine keeps its Couriers in a `Manager<Courier>` (`engine.couriers`, filled with `engine.addCourier`; `EngineDto`
has a matching `couriers` dto). `engine.transmit(message)` is async and calls `transmit` of every registered Courier;
a failing Courier does not affect the others. `engine.ready()` transmits the `MessageType.SYSTEM_INIT` Message
(counter `0`) and must be called once, after the whole setup (Modules, Renderers, Triggers, Reducers) is done.
`engine.restored()` is its counterpart for an Engine rebuilt from a snapshot (`EngineBuilder` in
[`@endjinn/serialization`](../serialization)): it transmits `MessageType.SYSTEM_RESTORED` instead. Both headers come
from `LifeCycleHeaderFactory` (in [`src/util`](./src/util)). The tutorial entry and steps add a `DEBUG` and a `DIRECT` Courier when
they create their Engine.

If a Courier has the optional `commands` Observable, `engine.addCourier` subscribes to it and passes every emitted batch to
`instruct`; the subscriptions end on dispose. Network Couriers live in [`@endjinn/courier-network`](../courierNetwork).

### Interceptors

A Courier may carry an outbound **Interceptor chain**, for optional features a single Courier needs (e.g. sending the
Engine structure), so neither the other Couriers nor the Engine core get more complex:

- The Courier's `dto.interceptors` (`InterceptorDto[]`, addressed by `key` / `domain`) lists the chain.
  `createCourierBase` builds `courier.interceptors` from it with the `ProviderName.INTERCEPTOR` Provider when the
  Courier gets its `sysArgs`, and disposes them with the Courier. No list: the Provider is never touched.
- `engine.transmit` runs each Courier's chain separately (`InterceptorChain`, in [`src/messaging`](./src/messaging))
  and then calls that Courier's `transmit` once per resulting Message, in order. The chain runs in the Engine, not in
  the Courier, because concrete Couriers replace `transmit` entirely and the Engine is where the Interceptors' input
  comes from (Interceptors still reach it through `sysArgs.engine`).
- An Interceptor returns `MessageDto[]`: `[]` drops the Message, `[message]` passes it, more items add Messages. A
  failing Interceptor is logged and skipped (its input passes unchanged).
- `createInterceptorBase(baseClass)` is the pass-through base concrete Interceptors extend. None is registered yet.
- Only outbound Messages are intercepted; Commands coming back through `commands` are not.

## Watchers and Triggers

`createWatcherBase(baseClass)` (in [`src/watcher`](./src/watcher)) holds what Renderers and Triggers share: it resolves
the Renderables of `dto.aliasMap` through the Engine, subscribes to them (a disposing Renderable disposes the Watcher,
an updated one calls `onRenderableUpdate`) and releases the subscriptions on dispose.

- `createRendererBase` — `onRenderableUpdate` calls `onRendererUpdate`, then emits `UPDATED` on its own Source.
- `createTriggerDefault` — `onRenderableUpdate` calls `onActivateAction`, which does nothing by default; registered
  under `ProviderName.TRIGGER` with the default key.
