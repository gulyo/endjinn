# AGENTS.md — kit projects

> Kit-specific rules for the projects in this folder. The root
> [`AGENTS.md`](../AGENTS.md) **still applies in full** (global style, ESLint
> rules, version governance, barrels, file naming, …) — this file only adds
> the kit-specific details.

## What is a kit

A `kit` is a project that implements frequently used EnDjinn elements — like
`Block`, `Module`, and in the future `Renderer`, … — as the **specific
implementations** of the more generic "interfaces" / "base classes" / "default
classes", which live in `lib/`. For example `ModuleTextInput` will be a
descendant of `ModuleDefault`.

Unlike `lib/` (generic building blocks, contracts and base classes), kits ship
concrete, ready-to-use implementations.

## Current kits + registration map

The member list (which kits exist, what each implements) lives in the [`README.md`](./README.md) member table.
The agent-relevant part — where each kit's implementations must register:

| Project                        | Registered into                                   |
|:-------------------------------|:--------------------------------------------------|
| `kit-block-essential`          | `Registry<Block>` — `ProviderName.BLOCK`          |
| `kit-module-essential`         | `Registry<Module>` — `ProviderName.MODULE`        |
| `kit-renderer-essential-react` | `Registry<Renderer>` — `ProviderName.RENDERER`     |

## Non-negotiables

1. **Kits count as libraries.** `eslint.config.ts` uses
   `@endjinn/eslint/library`; the tsconfigs extend
   `@endjinn/typescript/library.json`. Dual Node.js / browser: no Node globals.
2. **Always Vite.** Every kit bundles with Vite in library mode (`vite.config.ts` mirrors `lib/engine/vite.config.ts` —
   `es` format,
   workspace runtime dependencies kept external via `package.json`, sourcemap).
3. **Always npm-publishable.** Each kit's `package.json` must stay publish-ready (see the current kits for the exact
   shape): `0.1.0`-style version, MIT
   license, `type: module`, `exports` with the custom `@endjinn/source`
   condition, `files: ["dist"]`, `sideEffects: false`, `repository`,
   `private: false`.

## React kits

`kit-renderer-essential-react` is a React kit: `react` / `react-dom` are `peerDependencies` (`catalog:`, also in
`devDependencies` for local checks), never bundled. Its `vite.config.ts` externalizes peers **and their subpaths**
(`react/jsx-runtime`, `react-dom/client`); `tsconfig.json` extends `@endjinn/typescript/library-react.json` and
`eslint.config.ts` uses `@endjinn/eslint/react`. Consuming apps must list the React peers (and subpaths) in
`publishLib`'s `peers`.

The same holds for the other third-party runtimes of a kit (`react-markdown`, `remark-gfm`, `remend` in the React
kit): they are `peerDependencies` (+ `devDependencies`), every consuming app lists them in its `devDependencies`, and
`publishLib` bundles them into `dist/peer/` and the import map. The plugin needs each peer to resolve from the app (CommonJS and ESM-only packages both work).

### Keeping Renderer components current

`createRendererReactBase` owns `render`: it returns a `RendererReactHost` (keyed by the Renderer), which subscribes to
the Renderer's update observable and calls `renderContent()` on every update, so the component always gets the
**current** `getProps()` - nothing re-renders a parent Layout when only a child's Module changes. A concrete Renderer
therefore implements **`renderContent`** (never `render`), and its component reads its data from props with **no**
`useSyncExternalStore` of its own. Parents display a child with `child.render()`.

### Styling of Renderers

Renderers in kits use **CSS modules** (`<Component>.module.css`) and the design-system `--edj-*` variables. Global CSS
must be avoided: a kit never relies on, or ships, global stylesheets. Class names are accessed with bracket notation
(`styles["name"]`, required by `noPropertyAccessFromIndexSignature`).

## Layouts

A Layout is a Renderer implementing `Layout` (`lib/interface/src/render/Layout.ts`) and owning
`Area`-s (`lib/interface/src/render/Area.ts`). Concept: [`lib/interface/README.md`](../lib/interface/README.md).
Implement one in two steps, following the Providable implementation pattern:

1. **Base** — `createLayoutReactBase(baseClass)` (React kit, `renderer/base`) adds the `areas` Manager (created in the
   `sysArgs` setter), `assignRendererToArea` and the `setUpAreas()` hook. Never re-implement these.
2. **Concrete Layout** (`createRendererX(layoutBase)`, see `renderer/layoutSingle`):
   - override `setUpAreas()`: call `super.setUpAreas()`, then for each Area get an instance from
     `this.sysArgs.providers[ProviderName.AREA]` (address via `translateAddressProvider`) and add it with
     `this.areas.addSafe({ uid, item })`;
   - bind its configuration Module through an alias (e.g. `layout`); Area configuration (like `AreaDisplayFormat`) lives
     in the Module payload, not in the Renderer;
   - the component renders `Array.from(area)` — each child through `child.render()` — and must not leak outside its
     parent: fill it (`100%`), never grow over it, and scroll its content (`row`: horizontally, `column` / `grid`:
     vertically);
   - the Area element blurs whatever is rendered underneath it by default, on a mostly opaque primary background
     (`background-color: hsla(var(--edj-color-bg-primary), 0.85)` + `backdrop-filter: blur(var(--edj-length-x4))`, the
     same frosted look as the Outlet selector); keep that in the Area's stylesheet and deviate only deliberately;
   - register it with `createX(createLayoutReactBase<TAlias, TArea>(createRendererReactBase(baseRenderer)))`.
3. **Usage** — create child Renderers below the Layout's path (`path: [...layoutPath, alias]`) with `area` (and
   optionally `weight`) in the `CREATE_RENDERER` Command; the engine assigns them to the Area.

Areas are Sources: `createLayoutReactBase` subscribes to every Area added to `areas` and, on each `UPDATED` event,
calls `refreshSnapshot()` (new snapshot object) and emits `UPDATED` itself — so the component re-renders when children
are assigned, moved or disposed. A concrete Layout needs no extra wiring.

## Project layout

Every kit mirrors `lib/engine` exactly:

```
kit/<project-name>/
├── src/
│   ├── <Thing>.ts                     # one file per exported class / interface / function
│   ├── index.ts                       # barrel + `ProvidableLibrary` default export
│   └── registerProvidableConstructors.ts
├── eslint.config.ts                   # `@endjinn/eslint/library`
├── package.json
├── README.md
├── tsconfig.json                      # extends `@endjinn/typescript/library.json`, noEmit
├── tsconfig.build.json                # emitDeclarationOnly → `dist/`
└── vite.config.ts
```

Runtime dependencies are `workspace:*`; any other dependency must use a
`catalog:` version (see the root AGENTS.md version-governance rule).

## The `ProvidableLibrary` contract

Every kit implements the `ProvidableLibrary` interface from
`@endjinn/interface` (`lib/interface/src/injection/ProvidableLibrary.ts`):

1. `src/registerProvidableConstructors.ts` exports the entry point, typed as
   `ProvidableLibrary["registerProvidableConstructors"]` (or
   `ProvidableLibrary<TLibraryArgs>` when the kit needs extra loader args —
   see `lib/stateRedux/src/registerProvidableConstructors.ts`).

   Prepped state, before any implementation exists (current shape of both
   kits):

   ```ts
   import { type ProvidableLibrary } from "@endjinn/interface";

   export const registerProvidableConstructors: ProvidableLibrary["registerProvidableConstructors"] = (args) => {
   	return args.providers;
   };
   ```

2. `src/index.ts` re-exports it and hands the package itself over as a
   `ProvidableLibrary` via the default export — exactly the shape of
   `lib/engine/src/index.ts`:

   ```ts
   import type { ProvidableLibrary } from "@endjinn/interface";
   import { registerProvidableConstructors } from "./registerProvidableConstructors";

   export { registerProvidableConstructors } from "./registerProvidableConstructors";

   const library: ProvidableLibrary = {
   	registerProvidableConstructors,
   };

   export default library;
   ```

### Registering implementations (when classes are added)

Each concrete kit class is built with the **Providable implementation pattern** (see
[`../lib/AGENTS.md`](../lib/AGENTS.md) — canonical example
`lib/dependencyInjection/src/state/createModuleDefault.ts`): a `createMyKitBlock` function that takes the
resolved `TreeNode` base class and returns a constructor implementing `Block`. It is then registered in the
kit's `registerProvidableConstructors` into the matching registry — follow
`lib/engine/src/registerProvidableConstructors.ts`:

```ts
const override = addressProviderOverride ?? addressProviderIdentical;

const addressTreeNode = override({
	address: {
		domain: domain ?? DEFAULT_DOMAIN,
		key: DEFAULT_KEY,
	},
	provider: ProviderName.TREE_NODE,
});
const baseClass = providers[ProviderName.TREE_NODE].resolve(addressTreeNode);

const addressBlock = override({
	address: {
		domain: domain ?? DEFAULT_DOMAIN,
		key: "myKitBlock",
	},
	provider: ProviderName.BLOCK,
});
providers[ProviderName.BLOCK].register({
	...addressBlock,
	constructorFn: createMyKitBlock(baseClass),
});
```

- `DEFAULT_DOMAIN` / `DEFAULT_KEY` / `addressProviderIdentical` come from
  `@endjinn/util`;
- `domain` / `addressProviderOverride` come from the `args` of
  `registerProvidableConstructors` — they let loaders and downloaded kits
  re-address registrations;
- consumers call the **named** export with the fully set up provider set —
  see `../tutorial/entry/src/logic/initEntry.ts` for every supported call shape (`{ providers }`,
  `{ providers, domain }`, `{ providers, libraryArgs }`).

## Current state

- `kit-module-essential` has its first Module **class**, `markdown` (`createModuleMarkdown`, key
  `KeyModuleEssential.MARKDOWN`): it extends the `Module` registered under the default key, so its
  `registerProvidableConstructors` must run after the state library's (see `tutorial/step/step001/src/initEngine.ts`).
- `kit-block-essential` has no implementations yet; its `registerProvidableConstructors` is the prepped no-op shown
  above.
- **State:** kit classes and Renderers keep (almost) no local state - the state lives in Module payloads. See the
  `state-in-modules` skill (`.agents/skills/state-in-modules/SKILL.md`).

## Verification (repo root)

```sh
pnpm --filter @endjinn/kit-block-essential --filter @endjinn/kit-module-essential run lint
pnpm --filter @endjinn/kit-block-essential --filter @endjinn/kit-module-essential run check-types
pnpm --filter @endjinn/kit-block-essential --filter @endjinn/kit-module-essential run build
```
