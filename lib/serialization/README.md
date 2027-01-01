# @endjinn/serialization

Snapshots of an Engine, at two levels: `structure()` (nodes, addresses, `aliasMap`s, Areas) and `serialize()`
(structure plus payloads), and the rebuild of an Engine from a snapshot. The full design is in
[`doc/plan/2027-01-01_Serialization.md`](../../doc/plan/2027-01-01_Serialization.md).

## Status

All four phases of the plan are done.

- **Node level** (in the classes that own the data: `ProvidableBase`, `createModuleBase`, `createBlockBase`,
  `createLayoutReactBase`; an Area exposes `getEntries()` with the weights): `structure()` / `serialize()`, both flat
  (one node, no children).
- **Engine level** (here): `Engine.structure()` / `Engine.serialize()` return an `EngineSnapshotDto` (flat,
  parent-first lists of Renderables, Renderers and Triggers; no Couriers / Processors). The Engine caches its
  `structure()` and rebuilds it only after a change (see [`@endjinn/engine`](../engine)).
- **Rebuild** (here): `EngineBuilder` provides a new Engine with the snapshot's `pUid`, runs the setup hook (add
  Couriers, Processors), instructs the Commands of `SnapshotCommandTranslator` through the full Instructor chain and
  calls `engine.restored()` (`SYSTEM_RESTORED` instead of `SYSTEM_INIT`). Only Providers and Commands are used, so
  any state implementation rebuilds the same snapshot.

| Member                      | Purpose                                                                                                   |
| --------------------------- | --------------------------------------------------------------------------------------------------------- |
| `TreeTraversal`             | Pre-order, depth-first walk of a `TreeNode` tree (children in insertion order), parent first              |
| `TreeVisitor`               | Callback type: gets a node and a context, returns the context of its children (`undefined` skips)         |
| `EngineSnapshotBuilder`     | Builds the `EngineSnapshotDto` of an Engine at a `SnapshotLevel` (`structure` / `serialize`)              |
| `SnapshotVisitor`           | `TreeVisitor` that appends each node's flat `structure()` / `serialize()` to one shared list              |
| `SnapshotCommandTranslator` | Snapshot → ordered create Commands; a Renderer gets the `area` / `weight` it has in its parent Layout     |
| `RENDERABLE_COMMAND_TYPE`   | `providerName` → `CREATE_MODULE` / `CREATE_BLOCK`; any other Provider gets `CREATE_RENDERABLE`            |
| `EngineBuilder`             | Rebuilds an Engine from a snapshot (`build({ engine, snapshot, setup })`)                                 |
| `EngineBuilderArgs`         | Provide arguments of the Engine, the snapshot and the optional setup hook                                 |
| `EngineSetupHook`           | `(engine) => void \| Promise<void>`: adds Couriers and Processors before the Commands are instructed      |

```ts
const engine = await new EngineBuilder(providers).build({
	engine: { dto: { instructor: { processorContainer: getDefaultProcessorList() }, couriers: {}, renderables: {}, renderers: {}, triggers: {} } },
	snapshot: saved, // from engine.serialize()
	setup: (restored) => restored.instruct(createCourier), // a CREATE_COURIER Command
});
```

## Usage

```json
{
	"dependencies": {
		"@endjinn/serialization": "workspace:*"
	}
}
```

## Build

- source in `src/`, ESM output + `.d.ts` in `dist/` (Vite library mode + TypeScript declarations);
- dual Node.js / browser.
