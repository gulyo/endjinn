---
name: create-layout
description: Use when implementing or changing a Layout (a Renderer that owns Areas) in a kit, or when placing child Renderers into Areas - createLayoutReactBase, setUpAreas, Area styling, CREATE_RENDERER with area/weight.
---

# create-layout

A Layout is a Renderer implementing `Layout` (`lib/interface/src/render/Layout.ts`) and owning `Area`-s
(`lib/interface/src/render/Area.ts`). Concept (Areas, `assignRendererToArea`, `AreaDisplayFormat`, Commands):
`lib/interface/README.md`. Reference implementation: `kit/kitRendererEssentialReact/src/renderer/layoutSingle`.
General Renderer rules (renderContent, CSS modules, file layout): `create-react-renderer` skill.

## Steps

1. **Base** - `createLayoutReactBase(baseClass)` (React kit, `renderer/base`) adds the `areas` Manager (created in the
   `sysArgs` setter), `assignRendererToArea` and the `setUpAreas()` hook. Never re-implement these.
2. **Concrete Layout** (`createRendererX(layoutBase)`):
   - override `setUpAreas()`: call `super.setUpAreas()`, then for each Area get an instance from
     `this.sysArgs.providers[ProviderName.AREA]` (address via `translateAddressProvider`) and add it with
     `this.areas.addSafe({ uid, item })`;
   - bind its configuration Module through an alias (e.g. `layout`); Area configuration (like `AreaDisplayFormat`) lives
     in the Module payload, not in the Renderer;
   - the component renders `Array.from(area)` - each child through `child.render()`;
   - register: `createX(createLayoutReactBase<TAlias, TArea>(createRendererReactBase(baseRenderer)))`.
3. **Usage** - create child Renderers below the Layout's path (`path: [...layoutPath, alias]`) with `area` (and
   optionally `weight`) in the `CREATE_RENDERER` Command; the engine assigns them to the Area.
4. Catalogue sync: `kit-docs-sync` skill.

## Styling requirements

- The Layout must not leak outside its parent: fill it (`100%`), never grow over it, scroll its content (`row`:
  horizontally, `column` / `grid`: vertically).
- The Area element blurs whatever is rendered underneath it by default, on a mostly opaque primary background
  (`background-color: hsla(var(--edj-color-bg-primary), 0.85)` + `backdrop-filter: blur(var(--edj-length-x4))`, the same
  frosted look as the Outlet selector). Keep that in the Area's stylesheet; deviate only deliberately.

- Divide space between Areas in the golden ratio by default: `--edj-ratio-golden` (`Ratio.GOLDEN`), e.g.
  `flex: var(--edj-ratio-golden) 1 0%` on the larger Area and `flex: 1 1 0%` on the smaller one (reference:
  `layoutDual`). Never `calc(var(--edj-ratio-golden) * 1fr)`: `calc()` cannot produce `fr` units, so the browser drops
  the declaration. Never hardcode `1.618`.

## Reactivity

Areas are Sources: `createLayoutReactBase` subscribes to every Area added to `areas` and, on each `UPDATED` event,
calls `refreshSnapshot()` (new snapshot object) and emits `UPDATED` itself, so the component re-renders when children
are assigned, moved or disposed. A concrete Layout needs no extra wiring.
