---
name: create-react-renderer
description: Use when writing or changing a React Renderer in kit/kitRendererEssentialReact - file layout, renderContent (never render), props-driven components, CSS-module styling with --edj-* variables, registration. For Layouts (Renderers owning Areas) also read create-layout.
---

# create-react-renderer

Model new Renderers on `kit/kitRendererEssentialReact/src/renderer/text/` (simple) or `image/`. After the change run
the `kit-docs-sync` skill checklist (README list, key enum, registration, barrels). State: `state-in-modules` skill.
Factory pattern: `providable-implementation` skill.

## File layout (`src/renderer/<name>/`)

`Renderer<Name>Alias.ts`, `Renderer<Name>Snapshot.ts`, `Renderer<Name>Props.ts`, `Renderer<Name>Component.tsx`,
`createRenderer<Name>.tsx`, `index.ts` (+ `Renderer<Name>Component.module.css`, `<name>.constant.ts` when needed).
One export per file. Export from `src/renderer/index.ts` (alphabetical).

## Keeping components current

`createRendererReactBase` owns `render`: it returns a `RendererReactHost` (keyed by the Renderer) that subscribes to the
Renderer's update observable and calls `renderContent()` on every update, so the component always gets the **current**
`getProps()`. Nothing re-renders a parent Layout when only a child's Module changes.

- A concrete Renderer implements **`renderContent`** - never `render`.
- The component reads its data from props with **no** `useSyncExternalStore` of its own.
- Parents display a child with `child.render()`.
- The Module is bound through an alias (`aliasMap: { text: [...path] }`); the alias name comes from `Renderer<Name>Alias`.

## Renderers that write back (input style)

Model: `src/renderer/input/`. A Renderer never mutates a Module itself; it instructs a Command:

- an instance method (`changeValue`) builds `{ ...commandHeader(), type: CommandType.UPDATE_RENDERABLE, path, payload }`
  (`satisfies CommandUpdateRenderableDto<ModuleXPayload>`) from `this.dto.aliasMap?.<alias>` and calls `this.instruct`;
  return early when the alias is not bound;
- the method reaches the component through **`getPropsExtra`** (`() => ({ changeValue: this.changeValue })`); the
  optional callback is declared in `Renderer<Name>Props`;
- DOM-to-state conversion (e.g. `readInputValue`) lives in its own file; the stored value stays JSON serializable;
- no local state: the update re-renders the component through the Module (`state-in-modules`).

## Styling

- **CSS modules** (`<Component>.module.css`, imported as `styles`) and the design-system `--edj-*` variables
  (definitions: `lib/design`, `lib/interface/src/design`). Never inline style, never global CSS: a kit neither relies on
  nor ships global stylesheets. If a new variable seems necessary, ask the user.
- **HARD RULE: no new colors, color variables, lengths or length variables, no hardcoded literals** - only existing
  `--edj-*` variables, optionally altered through a CSS function (`hsla(var(--edj-color-…), 0.3)`, `calc(...)`).
- Relative units only (`em`, `rem`, `vh`, `vw`, `%`).
- **Respect the container size.** A component never overflows its container DOM element (usually an Area):
  `box-sizing: border-box`, `min-inline-size: 0`, `max-inline-size: 100%` (with a margin:
  `calc(100% - 2 * <margin>)`), wrap long text, scroll wide content.
- Content Renderers use the shared airy look: `--edj-length-x8` margin, `appear` fade-in keyframes
  (`--edj-duration-long`), disabled under `prefers-reduced-motion`.
- Class names via bracket notation: `styles["name"]` (`noPropertyAccessFromIndexSignature`).
- Dynamic values (e.g. `objectPosition`) reach the stylesheet as CSS custom properties.
- Lint with `stylelint` too.

## Registration

`src/enumerable/KeyRendererEssential.ts` gets the key; `src/registerProvidableConstructors.ts` registers
`createRenderer<Name>(createRendererReactBase(baseRenderer))` under it.

## Verify (in `kit/kitRendererEssentialReact`)

`pnpm exec eslint --fix src`, `pnpm exec tsc --noEmit -p tsconfig.json`, `pnpm exec stylelint "src/**/*.css"`.
