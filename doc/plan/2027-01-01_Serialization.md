# Serialization of the Engine

Status: **plan, round 3**. All decisions are recorded below; no open questions remain.
Phases 1, 2 and 3 are implemented.

## Goal

Take a snapshot of an Engine at two levels:

| Level         | Method        | Consumer                                                    | Content                                |
|---------------|---------------|-------------------------------------------------------------|----------------------------------------|
| structure     | `structure()` | run-time analysis: dev tools, an MCP tool for an LLM        | nodes, addresses, `aliasMap`s, Areas   |
| full snapshot | `serialize()` | save / load: restore a session from a saved file            | structure **plus** payloads            |

Hard constraint: `dto` is `readonly`, set in the constructor and never changed. A snapshot never returns `this.dto`;
it builds a new object from the `dto` and the current live state.

No format versioning for now; it can be added later.

## Decisions

| #  | Topic                   | Decision                                                                                 |
|----|-------------------------|------------------------------------------------------------------------------------------|
| D1 | Shape                   | Flat, parent-first list per forest                                                       |
| D2 | Restore path            | Replay Commands. Builder classes do it, through Providers; Providables stay lean         |
| D3 | Implementation-neutral  | A snapshot and its rebuild do not depend on the implementation (Redux or simple state)   |
| D4 | pUid                    | Kept: restored instances get their old `pUid`                                            |
| D5 | Areas / weights         | Part of the structure, stored with the Layout                                            |
| D6 | Blocks                  | Derived payload only by default: structure (incl. `aliasMap`), no payload                |
| D7 | Couriers / Processors   | Setup, not snapshot. A setup hook adds them while the Engine is being built              |
| D8 | `aliasMap`s             | In structure and snapshot (Renderers, Triggers, and Blocks once they have one)           |
| D9 | Iterable entry type     | `TreeNode extends Iterable<[Alias, TreeNode]>`, like `Manager`                           |
| D10| Couriers / Processors   | Left out of the structure level too                                                      |
| D11| Package                 | New package `lib/serialization` (`@endjinn/serialization`)                               |
| D12| After a rebuild         | A new Message, `MessageType.SYSTEM_RESTORED`, instead of `SYSTEM_INIT`                   |
| D13| Replayed Commands       | No different from Commands of any other origin: full Instructor chain, nothing bypassed  |

## What the code does today (relevant facts)

1. `ProvidableBase.serialize()` returns only `{ pUid }`; nothing overrides it.
2. `TreeNodeDefault` keeps children in a `protected children: Map`; `TreeNode` cannot enumerate them.
3. The constructor `dto` is stale for live data: Module payloads live in the store (`data`), Manager
   `itemContainer` is never updated (and `ManagerDefault` ignores it on construction), children are never in the
   parent's dto.
4. A Renderer's area / weight is carried by `CREATE_RENDERER` / `ASSIGN_RENDERER_TO_AREA` and lives in the
   Layout's `areas` Manager, not in any node dto.
5. `ProvidableBase` already uses `dto.pUid` when present (D4 needs no change there); `ModuleRedux` keys the store
   by path and calls `update(dto.content)` when it gets its `domainArgs`, so a `CREATE_MODULE` carrying the saved
   content restores the payload with any state implementation (D3).
6. `Instructor.addProcessor()` and `Engine.addCourier()` exist, so the setup hook needs no new API on those.

## Design

### 1. TreeNode is Iterable

```ts
interface TreeNode extends Providable, Iterable<[Alias, TreeNode]> { ... }
```

`TreeNodeDefault[Symbol.iterator]()` returns `this.children[Symbol.iterator]()` (a read-only Map iterator).

Evaluation of Iterable versus a `nodes()` function:

- **Pro** — consistent with `Manager` (`Iterable<[TUid, TItem]>`) and `Area` (`Iterable<Renderer>`): `for...of`,
  `Array.from`, spread all work, and no new named member is added to the interface.
- **Pro** — with public iteration the traversal does not have to live on the node (see 2), so Providables stay lean.
- **Pro** — no conflict today: no `TreeNode` implementation is iterable yet; `Layout` exposes its Areas through the
  separate `areas` Manager.
- **Con** — an object has only one iteration meaning. A future node that wants to iterate something else (e.g. its
  Areas) cannot; it must expose that through a property, as `Layout.areas` already does.
- **Con** — code that treats iterables generically (e.g. React rendering an iterable as a child list) would walk the
  children if a node object ever got there by mistake. Low risk: nodes are not passed as JSX children.

Entry type: `[Alias, TreeNode]`, like `Manager` and `Map` (D9).

### 2. Traversal as a separate class

Because iteration is public, the traversal is a standalone class, not a method on every node:

```ts
/** Called for every node; the return value is the context of its children. `undefined` skips the subtree. */
type TreeVisitor<TContext> = (node: TreeNode, context: TContext) => TContext | undefined;

class TreeTraversal {
	run<TContext>(root: TreeNode, visitor: TreeVisitor<TContext>, context: TContext): void;
}
```

Pre-order, depth-first, children in insertion order: parent first, so the visit order is also a valid replay order.
For the flat shape (D1) the visitor pushes into one shared array and returns it. Placement: `lib/serialization`
(D11).

### 3. `Serializable` gets `structure()`

```ts
interface Serializable {
	structure(): DataTransferObject; // one node, no payload
	serialize(): DataTransferObject; // one node, with payload
	toString(): string;
}
```

Both are **flat**: one node, no children. Template in `ProvidableBase`:
`structure()` → `{ ...this.dto, pUid }` minus payload keys; `serialize()` → `{ ...this.structure(), ...payload }`.
Overrides add only what the class owns:

| Class          | `structure()` adds                                      | `serialize()` adds      |
|----------------|---------------------------------------------------------|-------------------------|
| Module         | drops `content`                                         | `content: this.data`    |
| Block          | drops `content` (D6)                                    | nothing (D6)            |
| Watcher        | `aliasMap` (paths, from the dto) (D8)                   | —                       |
| Layout         | `areas: { [area]: { alias, weight }[] }` (D5)           | —                       |

### 4. Snapshot Dto

```ts
interface EngineSnapshotDto extends ProvidableDto {
	renderables: RenderableDto[]; // flat, parent-first; ModuleDto with content in a full snapshot
	renderers: RendererDto[];     // flat, parent-first; Layouts carry their areas
	triggers: TriggerDto[];       // flat, parent-first
}
```

The structure level uses the same shape without payloads. Couriers and Processors are in neither level (D7, D10).

`Engine.structure()` / `Engine.serialize()` run `TreeTraversal` over the roots of each Manager with a
structure / snapshot visitor.

### 5. Rebuild (builder classes)

All in `lib/serialization` (implementation-independent, D11):

- **`SnapshotCommandTranslator`** — `EngineSnapshotDto` → ordered `CommandDto[]`: every Renderable as
  `CREATE_RENDERABLE` / `CREATE_MODULE` / `CREATE_BLOCK` (chosen by `providerName`), then every Renderer as
  `CREATE_RENDERER` with `area` / `weight` looked up in its parent Layout's `areas`, then every Trigger as
  `CREATE_TRIGGER`. Parent-first order comes from the list itself.
- **`EngineBuilder`** — provides the Engine through its Provider, runs the **setup hook**
  (`(engine: Engine) => void | Promise<void>`: add Couriers, Processors), then instructs the translated Commands in
  order, then calls `engine.restored()` (see 6).

The builders use only Providers and Commands, so Redux or a simple state implementation rebuilds the same snapshot.
The replayed Commands go through the full Instructor chain like any other Command (D13).

### 6. `SYSTEM_RESTORED` Message

- `MessageType.SYSTEM_RESTORED` plus its Message Dto in `lib/interface` (same header as `SYSTEM_INIT`).
- `Engine.restored(): Promise<void>`, the counterpart of `ready()`: transmits `SYSTEM_RESTORED` through all Couriers.
  `ready()` and `restored()` share one private header builder in `createEngineDefault`. `EngineBuilder` calls
  `restored()` instead of `ready()`.

### 7. Package dependencies

```
@endjinn/interface  <-  @endjinn/dependency-injection  <-  @endjinn/serialization  <-  @endjinn/engine
```

- `@endjinn/serialization` depends on `interface`, `dependency-injection` and `util` only. `EngineBuilder` reaches
  the Engine through its Provider and the `Engine` interface, never through `@endjinn/engine`.
- `@endjinn/engine` depends on `@endjinn/serialization` for `TreeTraversal` and the visitors, which
  `Engine.structure()` / `Engine.serialize()` use. No cycle.
- The package is created with the `create-lib-or-kit-project` skill; `lib/README.md` member table is updated in the
  same change.

## Phases

1. **Iteration and traversal** — create `lib/serialization`; `TreeNode extends Iterable`,
   `TreeNodeDefault[Symbol.iterator]`, `TreeVisitor`, `TreeTraversal`, tests.
2. **Node-level serialization** — `structure()` on `Serializable`; `ProvidableBase`, Module, Block, Watcher, Layout
   overrides; tests.
3. **Engine snapshot** — `EngineSnapshotDto`, `Engine.structure()` / `Engine.serialize()`, tests.
4. **Rebuild** — `SYSTEM_RESTORED` + `Engine.restored()`, `SnapshotCommandTranslator`, `EngineBuilder` with the
   setup hook, round-trip test.

Each phase is confirmed before it starts. Acceptance per phase: ESLint clean, barrels checked, `test/lib` green,
docs updated. Final acceptance: snapshot → rebuild → snapshot gives an identical result (pUids, structure,
payloads, areas).

## Open questions

None.
