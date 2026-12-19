# @endjinn/kit-renderer-essential-react

Essential React `Renderer` implementations for the EnDjinn ecosystem.

A kit implements frequently used EnDjinn elements as concrete implementations of the generic interfaces / base
classes from `lib/`; shared types come from [`@endjinn/interface`](../../lib/interface).

This kit differs from the other kits in being a **React** project: `react` and `react-dom` are **peer
dependencies** (versions from the pnpm catalog). The consuming app provides them — the same way it provides the
libraries, via the importmap written by `@endjinn/vite-plugin-publish-lib` (list `react`, `react/jsx-runtime`,
`react-dom`, `react-dom/client` in its `peers`).

Implementations (registered by `registerProvidableConstructors` under `KeyRendererEssential`):

- `outlet` — renders null or one of the Renderers managed by it (`ModuleOutletPayload`). When the payload's
  `rendererLabelMap` is non-empty, a column of buttons (one per label, `RendererOutletSelector`) is shown beside the
  content; the click handler is still a placeholder;
- `text` — displays the primitive of a `ModulePrimitive` Module as text, with its optional label. The Module is
  bound through the `text` alias (`aliasMap: { text: [...path] }`);
- `image` — displays a `ModuleImage` Module (`ModuleImagePayload`) as an `img` element, bound through the `image`
  alias (`aliasMap: { image: [...path] }`). The `base64` data url wins over `url`; `objectFit` is a CSS-module class,
  `objectPosition` / `aspectRatio` reach the stylesheet as CSS custom properties;
- `layoutSingle` — a Layout (`LayoutReact`) with one Area, `main`. Its `ModuleLayout` Module (`ModuleLayoutPayload`) is
  bound through the `layout` alias (`aliasMap: { layout: [...path] }`) and sets the Area's `displayFormat`:
  `row` (horizontal scroll), `column` (default, vertical scroll) or `grid` (vertical scroll). It fills its parent and
  scrolls instead of growing. Child Renderers join the Area through `area: "main"` in their `CREATE_RENDERER` Command.
  See [`kit/AGENTS.md`](../AGENTS.md#layouts) for how Layouts are built.

## Usage

In each consuming project's `package.json`, add it as a workspace dependency:

```json
{
	"dependencies": {
		"@endjinn/kit-renderer-essential-react": "workspace:*"
	}
}
```

Then import the kit:

```ts
import {} from /* kit */ "@endjinn/kit-renderer-essential-react";
```

## Styling

Renderers style themselves with **CSS modules** (`<Component>.module.css`, imported as `styles`), using the
design-system `--edj-*` variables. Avoid global CSS: the shared Vite preset scopes the class names and injects the
styles into the bundle, so a Renderer needs nothing from the consuming app.

## Build

- source in `src/`, ESM output + `.d.ts` in `dist/`;
- the JavaScript is packaged with Vite (library mode, workspace dependencies and React peers — including subpaths
  like `react/jsx-runtime` — kept external); the declarations are emitted by the repo's TypeScript 7
  (`tsconfig.build.json`);
- `tsconfig.json` extends `@endjinn/typescript/library-react.json` (`jsx: react-jsx`), `eslint.config.ts` uses
  `@endjinn/eslint/react`;
- the package is always kept ready to be published to npm.
