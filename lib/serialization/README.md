# @endjinn/serialization

Snapshots of an Engine, at two levels: `structure()` (nodes, addresses, `aliasMap`s, Areas) and `serialize()`
(structure plus payloads), and the rebuild of an Engine from a snapshot. The full design is in
[`doc/plan/2027-01-01_Serialization.md`](../../doc/plan/2027-01-01_Serialization.md).

## Status

Phases 1 to 3 of the plan are done: iteration and traversal and the Engine snapshot (here), and node-level `structure()` / `serialize()`
(in the classes that own the data: `ProvidableBase`, `createModuleBase`, `createBlockBase`, `createLayoutReactBase`;
an Area exposes `getEntries()` with the weights). Both node methods are flat: one node, no children. `Engine.structure()` / `Engine.serialize()` return an
`EngineSnapshotDto` (flat, parent-first lists of Renderables, Renderers and Triggers; no Couriers / Processors).

| Member          | Purpose                                                                                           |
| --------------- | ------------------------------------------------------------------------------------------------- |
| `TreeTraversal` | Pre-order, depth-first walk of a `TreeNode` tree (children in insertion order), parent first      |
| `EngineSnapshotBuilder` | Builds the `EngineSnapshotDto` of an Engine at a `SnapshotLevel` (`structure` / `serialize`) |
| `SnapshotVisitor` | `TreeVisitor` that appends each node's flat `structure()` / `serialize()` to one shared list |
| `TreeVisitor`   | Callback type: gets a node and a context, returns the context of its children (`undefined` skips) |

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
