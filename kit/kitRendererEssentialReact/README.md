# @endjinn/kit-renderer-essential-react

Essential React `Renderer` implementations for the EnDjinn ecosystem.

A kit implements frequently used EnDjinn elements as concrete implementations of the generic interfaces / base
classes from `lib/`; shared types come from [`@endjinn/interface`](../../lib/interface).

This kit differs from the other kits in being a **React** project (the Markdown Renderer also needs `react-markdown`,
`remark-gfm` and `remend`, peer dependencies the consuming app lists in its `devDependencies` too): `react` and `react-dom` are **peer
dependencies** (versions from the pnpm catalog). The consuming app provides them — the same way it provides the
libraries, via the importmap written by `@endjinn/vite-plugin-publish-lib` (list `react`, `react/jsx-runtime`,
`react-dom`, `react-dom/client` in its `peers`).

Implementations (registered by `registerProvidableConstructors` under `KeyRendererEssential`):

- `input` — displays a `ModuleInput` Module (a `ModulePrimitive` extended with the optional attributes of an HTML 5
  `input`) as an `<input>` with an optional `<label>`. Missing attributes get defaults (`type` `text`, `id` / `name` from
  the Renderer's `pUid`); `onChange` writes the typed value (`boolean` / `number | null` / `string`) into `primitive`
  of the Module. Bound through the `input` alias (`aliasMap: { input: [...path] }`);
- `outlet` — renders null or one of the Renderers managed by it (`ModuleOutletPayload`). When the payload's
  `rendererLabelMap` is non-empty, a column of rows (one per label, `RendererOutletSelector`) is shown beside the
  content: a button that activates the Renderer (`UPDATE_RENDERABLE` on `activeRenderer`) and a `×` delete button, omitted
  for the aliases flagged `true` in `rendererReadOnlyMap`. Delete instructs a `PURGE_RENDERER` Command for the Renderer
  and an `UPDATE_RENDERABLE` that drops its label (and clears `activeRenderer` when it was active);
- `sendData` — displays a `ModuleSendData` Module as a `<button>`. A click transmits a `DATA` Message
  (`Engine.transmit`) carrying every other Renderable bound to the Renderer (DTO + current `data` as `content`, by
  alias); the payload's `action` becomes the Message's `action`. Bound through the `sendData` alias
  (`aliasMap: { sendData: [...path], <anyAlias>: [...path] }`);
- `text` — displays the primitive of a `ModulePrimitive` Module as text, with its optional label. The Module is
  bound through the `text` alias (`aliasMap: { text: [...path] }`);
- `toast` — displays the `visible` Toasts of a `ModuleToast` (message, `variant` colors from the Theme, a dismiss
  button unless `dismissible` is `false`). Bound through the `toast` alias (`aliasMap: { toast: [...path] }`). Bound to a
  `ModuleToast`, a `ToastScheduler` runs the stack: it admits the waiting Toasts (`admit`) as room frees up and removes
  each Toast after its timeout (`timeout` / `defaultTimeout` / default 5000 ms, counted from the moment it became
  visible; `noTimeout` keeps it), the two processes independent of each other. The dismiss button issues an
  `UPDATE_RENDERABLE` Command `{ dismiss: id }`. Anchoring is pure CSS (anchor positioning, no JS layout): the stack is
  `position: fixed` and placed in the payload's `corner` of the element that contains it - the stylesheet names that
  parent an anchor (`:has(> .stack)`, `anchor-scope`; inside a Layout the wrapper `div[data-container-renderer]` is
  skipped and the Layout's element is the anchor), so several Toast Renderers never meet and no container is
  modified or has to be positioned. The width is limited to the container's (`anchor-size`). The newest Toast is the
  closest to the corner;
- `image` — displays a `ModuleImage` Module (`ModuleImagePayload`) as an `img` element, bound through the `image`
  alias (`aliasMap: { image: [...path] }`). The `base64` data url wins over `url`; `objectFit` is a CSS-module class,
  `objectPosition` / `aspectRatio` reach the stylesheet as CSS custom properties;
- `markdown` — displays the primitive of a `ModuleMarkdown` (or a plain `ModulePrimitive` with a string) as Markdown
  (GitHub flavoured, via `react-markdown` + `remark-gfm`), with its optional label. Bound through the `markdown` alias
  (`aliasMap: { markdown: [...path] }`). Raw HTML is not rendered and unsafe urls are stripped. Streaming: the source
  is split into top level blocks (`splitMarkdownBlocks`), finished blocks are memoized and the last block is completed by
  `remend` (unterminated `**`, inline code, links, fences). Bound to a `ModuleMarkdown`, the Renderer also types the
  stream: a `MarkdownChunkDrainer` commits the Module's waiting `chunks` one by one on a timer (30 ms, faster for a
  big backlog so the text never lags more than ~1 s; long chunks word by word), never blocking, and stops on dispose.
  While streaming, the words of the last block fade in (a rehype plugin wraps them in spans with a CSS animation;
  `prefers-reduced-motion` turns it off). `fadingDisabled` in the payload commits chunks at once and renders plain.
  One Renderer per Module: two Renderers on the same streaming Module would compete for the chunks - set
  `fadingDisabled` then.
- `layoutDual` — a Layout (`LayoutReact`) with two Areas, `primary` and `secondary`, shown in
  the golden ratio (`--edj-ratio-golden`, `primary` is the wider). Its `ModuleLayout` Module (`ModuleLayoutPayload`) is bound
  through the `layout` alias (`aliasMap: { layout: [...path] }`); the Areas stack their children vertically and scroll on
  their own, so `displayFormat` is not used. The Areas sit next to each other by default; the optional `stacked: true`
  flag of the Module payload puts `secondary` below `primary`. Children are wrapped in a container `div` like in `layoutSingle`
  and join an Area through `area: "primary"` / `area: "secondary"` in their `CREATE_RENDERER` Command.
- `layoutSingle` — a Layout (`LayoutReact`) with one Area, `main`. Its `ModuleLayout` Module (`ModuleLayoutPayload`) is
  bound through the `layout` alias (`aliasMap: { layout: [...path] }`) and sets the Area's `displayFormat`:
  `row` (horizontal scroll), `column` (default, vertical scroll) or `grid` (vertical scroll). It fills its parent and
  scrolls instead of growing, and its Area blurs the elements underneath it (light backdrop blur on a mostly opaque primary background). Child Renderers join the Area through `area: "main"` in their `CREATE_RENDERER` Command.
  See the `create-layout` skill (`.agents/skills/create-layout/SKILL.md`) for how Layouts are built.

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

Content Renderers (text, image, input, markdown) share an airy look: an outer margin (`--edj-length-x8`), inner padding
where they hold text, and a fade-in with a slight upward slide on mount (`--edj-duration-long`, disabled under
`prefers-reduced-motion`). Layouts and the Outlet are intentionally unstyled in this respect. The exception are LayoutSingle and LayoutDual: they wrap each child in a plain container `div` (no borders, shadows or
backdrop effects; in a column / Area it takes the full width and the content decides how much of it it fills) marked with `data-container-renderer="<pUid>"`, a stable hook for
scrolling to a Renderer.

**Size containment.** A Renderer component must never exceed the size of its container DOM element (usually an Area).
Use `box-sizing: border-box`, `min-inline-size: 0` and `max-inline-size: 100%` (for elements with a margin:
`calc(100% - 2 * <margin>)`), wrap long text (`overflow-wrap`) and scroll wide content (`overflow-x: auto`) instead of
letting it overflow.

## Build

- source in `src/`, ESM output + `.d.ts` in `dist/`;
- the JavaScript is packaged with Vite (library mode, workspace dependencies and React peers — including subpaths
  like `react/jsx-runtime` — kept external); the declarations are emitted by the repo's TypeScript 7
  (`tsconfig.build.json`);
- `tsconfig.json` extends `@endjinn/typescript/library-react.json` (`jsx: react-jsx`), `eslint.config.ts` uses
  `@endjinn/eslint/react`;
- the package is always kept ready to be published to npm.
