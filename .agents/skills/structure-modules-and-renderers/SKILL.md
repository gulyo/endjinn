---
name: structure-modules-and-renderers
description: Use when you generate Modules and Renderers by Commands (CREATE_MODULE / CREATE_RENDERER, e.g. in a back-end Reducer or a step) and have to decide their paths, nesting, creation order and names - the mirrored Module / Renderer tree convention, aliasMap paths, removing a subtree through one Module, Outlet children.
---

# structure-modules-and-renderers

Modules (state) and Renderers (UI) live in **two separate trees** of `TreeNode`-s: `engine.renderables` and
`engine.renderers`. The path (`PathTree = [Alias, ...Alias[]]`) of a node is the names of its ancestors plus its own
name; the last element is its name, unique inside the parent.

## How the Engine treats the trees (verified in the code)

- **Root** = path of length 1: added to the Engine (`addRenderable` / `addRenderer`).
- **Child** = longer path: the Processor takes `engine.renderables|renderers.getSafe(path[0])` and calls
  `getRelative(path.slice(0, -1))?.addNode(node)`. So **the parent must exist before the child** (a missing root
  throws; a missing deeper parent silently drops the node). Order the Commands parent first.
- **Disposing a node disposes its sub-tree** (children first) and then removes the node from its parent
  (`TreeNodeDefault`). Disposing a Module announces `DISPOSING`, so the Renderers bound to it dispose themselves.
  Roots are held by the Engine's Managers, not by a parent node.
- `aliasMap` of a Renderer: key = alias the Renderer knows (`input`, `image`, `layout`, `outlet`, `sendData`, ...), value
  = the **path of a Module**. A `sendData` Renderer also lists the input Modules it transmits (key = their name); the
  `DATA` Message carries them in `renderables` under these keys.
- An Outlet shows `renderer.getNode(activeRenderer)`: the alias is the **name (last path element)** of a child Renderer
  of the Outlet. `rendererLabelMap` (alias -> label) fills its selector.

## Convention for generated structures: mirror the trees

**A Module has the same path as the Renderer it supports.** The Module tree mirrors the Renderer tree:

```
Module / Renderer path                   what
["main"]                                 Layout (the step creates both)
["main", "Query"]                        input
["main", "results"]                      Outlet
["main", "results", "g7"]                a gallery: layoutSingle (GRID)
["main", "results", "g7", "image0"]      an image of the gallery
```

Why: it is readable (one path names the pair), and **removing one Module removes the whole subtree** - the Modules below
it and, through disposal, all their Renderers: remove `["main", "results", "g7"]` and the gallery is gone; remove
`["main", "results"]` and the whole Outlet is. Group things that must disappear together under one node.

Rules:

1. **One constant per path, used for both.** Define `QUERY_PATH: PathTree = [...MAIN_PATH, QUERY_NAME]` once in a
   `<topic>.constant.ts` and use it as the Module `path`, the Renderer `path` and in `aliasMap` values. No inline
   `["x"]` arrays, no separate "module path" / "renderer path" constants. Build deeper paths from the parent path
   (`[...RESULTS_PATH, name]`).
2. **Create parent first**, in one `instruct` batch: Module, then its Renderer, then the children (Module, Renderer, ...).
   The first node of the tree (`["main"]`, the Layout Module and Renderer) belongs to the step's `initLogic`; the
   back-end / Reducer creates its nodes below it.
3. **Names.** Fixed UI elements: the human-readable label-like name (`Query`, `Send`, `results`). Dynamic groups: a
   compact generated name, unique in the parent and stable (`g<Message counter>`); children `<kind><index>`
   (`image0`...). The human-readable text (the query) goes into the label (`rendererLabelMap`, `label`, `alt`), not the
   path.
4. **A Layout's children join it by path**: a Renderer path below a Layout Renderer plus `area` / `weight` in the
   `CREATE_RENDERER` Command places it. Its Module (`ModuleLayoutPayload`) is the Module at the same path.
5. **Divergence is allowed, deliberately.** A Module shared by several Renderers, or state that must outlive a UI
   subtree, may live elsewhere: then say why in a comment. Older steps (`step001`-`step004`) keep flat Modules.

## Updates

`UPDATE_RENDERABLE` is a **shallow merge** per Module (nested objects such as `rendererLabelMap` are replaced whole).
To extend one, read the current value and send the merged one. A stateless back-end gets it by binding the Module to the
`sendData` Renderer (`aliasMap`), so it arrives in the Message `renderables[alias].content`
(see `tutorial/back/back005`: `Reducer`, `createOutletUpdateCommand`).

## Checklist

- [ ] each Module path equals the path of its Renderer (or the exception is documented)
- [ ] paths come from constants, built from the parent path
- [ ] Commands ordered parent first; the root belongs to the step
- [ ] `aliasMap` values are Module paths; `sendData` lists every Module whose data it needs
- [ ] dynamic groups sit under one node, so one Module removal removes them
- [ ] `PathTree` typed (not `string[]`)
