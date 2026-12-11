# @endjinn/vite-plugin-publish-lib

Vite plugin (tool convention — raw `.ts`, `main` points at `index.ts`) that publishes a set of
workspace libraries (and their transitive workspace dependencies and peer dependencies) into the
host project's build output, so a built app ships its design-system / library dependencies as a
predictable, self-describing folder with a working import map for browser module resolution.

During `vite build` it:

1. Resolves the **transitive workspace dependency closure** of the requested libraries (only
   `workspace:*` deps are followed; third-party deps are not).
2. Collects the **peer dependencies** of every library in the closure, plus any explicitly-listed
   `peers` (third-party packages to bundle).
3. Copies, for every library, the files referenced by their `package.json` `exports` field (the
   public API) into `<outDir>/<outputDir>/<name>_<id>/`.
4. **Bundles each peer dependency** into a single browser-ready ESM file (via Vite's programmatic
   `build()`) into `<outDir>/peer/<name>@<version>.js`, reusing a cached bundle when one already
   exists for that `name@version` (see [Peer bundling](#peer-bundling)).
5. Writes a `manifest.json` and an `importmap.json` into `<outDir>`.
6. Injects a `<script type="importmap">` into the built `index.html` so the browser can resolve bare
   specifiers (e.g. `@endjinn/design`, `rxjs`) to the published relative URLs.

**It does not build the workspace libraries.** It only copies their already-built `dist/` files.
Turbo (`dependsOn: ["^build"]`) guarantees the libraries are built before the host project, so
their `dist/` folders exist by the time this runs. Workspace libraries keep their runtime
dependencies as bare specifiers, resolved at runtime via the import map. **Peer dependencies are
different:** they are bundled into a single self-contained ESM file so the browser can load them
without a bundler (see [Peer bundling](#peer-bundling)).

## What it copies (workspace libraries)

For each export section (`.`, `./sub`, …) of a workspace library's `exports` field, the plugin starts
from:

- the `import` file (the ESM entry, e.g. `dist/index.js`)
- the `types` file (the declarations, e.g. `dist/index.d.ts`)

…then takes the **transitive closure** of their relative references, so it also pulls in:

- the `.map` sibling of every file it copies (if present)
- the whole **declaration graph** — every `.d.ts` the `types` file re-exports or imports
  (e.g. `Design.d.ts`, `theme/index.d.ts`, `theme/themeDto*.d.ts`)
- any **code-split chunks** the `import` files depend on (e.g. `dist/chunk-abc.js`)

This keeps the copy precise (only the public API and what it references — not a package's internal,
non-exported files) while guaranteeing nothing the public API depends on is dropped, so the published
folder is a complete, self-consistent module for both JS and TypeScript consumers.

Workspace libraries land under `<outDir>/<outputDir>/<name>_<id>/`, preserving each file's path
relative to the deepest common directory of the copied set (the "dist root"). `<name>` is the package
name without its scope (`@endjinn/design` → `design`), and `<id>` is a per-build cache-busting token
(see [Cache-busting identifier](#cache-busting-identifier)). Peer dependencies are **not** copied —
they are bundled into a single file under `<outDir>/peer/` (see [Peer bundling](#peer-bundling)).

## Cache-busting identifier

Every published library folder carries a **per-build cache-busting identifier**: `<name>_<id>/` instead
of a bare `<name>/`. The `<id>` is a short random hex token (8 characters, from
`crypto.randomBytes(4)`) generated **once per build**, so it is shared by all libraries in that build
(e.g. `design_a1b2c3d4/`, `util_a1b2c3d4/`).

The identifier changes on **every** `vite build`, so the published file URLs are fresh each time and the
browser never serves a stale copy of a rebuilt library — no version bumps or manual cache clearing
required. It is generated at plugin creation, so it is consistent across the import map, the
`manifest.json`, and the copied files. Peer dependencies are **not** cache-busted this way — they keep
their `<name>@<version>.js` names (see [Peer bundling](#peer-bundling)).

Before publishing, the plugin removes any previously-published `lib/` and `peer/` folders from the build
output, so stale folders from an earlier build never accumulate (even in a project that does not set
`emptyOutDir: true`).

## Transitive workspace dependency closure

When you request `["@endjinn/design"]`, the plugin follows every `workspace:*` entry in its
`dependencies` field recursively, so it also publishes `@endjinn/dependency-injection`,
`@endjinn/interface`, and `@endjinn/util` (and any further workspace deps they declare). Third-party
dependencies (e.g. `catalog:` or fixed-version packages) are **not** followed — they are either
bundled into the library or resolved via peer dependency publishing.

## Peer bundling

Peer dependencies of every library in the closure are **bundled** — not copied — into a single
browser-ready ESM file each, using Vite's programmatic `build()` (lib mode, `es` format). The result
is published to `<outDir>/peer/<name>@<version>.js` and mapped in the import map.

There are two sources of peers, both routed through the same bundling path:

- the `peerDependencies` declared by the published libraries (auto-collected), and
- the `peers` option — explicit third-party packages you want bundled, e.g. `zone.js`. Use this for
  a package your app imports as an npm dependency that is neither a monorepo library nor a declared
  peer of one.

Why bundle instead of copy: a raw `node_modules` package is not browser-loadable. `rxjs` ships
extensionless relative imports (`from './Subscriber'`) that a browser cannot resolve, and
`@reduxjs/toolkit` bare-imports its own transitive deps (`immer`, `redux-thunk`, `reselect`,
`@standard-schema/utils`) that the browser would also fail to resolve. Bundling rewrites every
specifier and inlines the transitive deps into one self-contained file.

**What stays external.** When bundling a peer, the plugin keeps **all workspace libraries and all
peers** external (they are shared via the import map, so there is exactly one copy of each). Only
non-peer transitive dependencies are inlined. For example, the `@reduxjs/toolkit` bundle inlines
`immer` / `redux-thunk` / `reselect` but keeps `redux` as a bare import (it is itself a peer, shared
with `@endjinn/state-redux`).

**Caching.** Bundling a peer is expensive, so the result is cached in this plugin's own `build/`
folder (`tool/vite-plugin-publish-lib/build/`, which is git-ignored). The cache key is a short hash
of the external set (which peers stay external) plus the peer's `name@version` — the version is
baked into the file name — so a peer is bundled **once** and reused across every host build. A
rebuild only re-bundles a peer whose version changed, or when the peer set changes (a new external
set means a new cache sub-folder, so a now-shared peer is correctly re-bundled as external).

**Optimization profile.** The bundle targets `es2022` ESM, matching the
`@endjinn/typescript/library.json` preset (minified, `process.env.NODE_ENV` defined to
`"production"`). Peers whose preset differs (e.g. `@angular/*` with `angular.json`: legacy decorators,
`useDefineForClassFields: false`) are not used yet, so the shared `es2022` profile applies to every
peer today.

**Subpath peers.** A peer specifier may address a subpath of a package: `react/jsx-runtime`,
`react-dom/client`. Each specifier is resolved through the package's `exports` section (`.`,
`./jsx-runtime`, …), bundled into its own file (`peer/react-jsx-runtime@19.3.1.js`) and mapped in the
import map under the specifier itself. List every subpath the app imports in the `peers` option — a
subpath that is not listed is inlined into the host bundle instead of being shared.

**CommonJS peers.** A CommonJS entry (such as `react`) bundles to `export default` only, which breaks
`import { useState } from "react"`. For such an entry the plugin loads it in Node (production runtime),
reads its export names and bundles a generated wrapper that re-exports the module as `default` **and** as
one named export per key. ES module entries are bundled as they are. Inside the bundles, `require("<peer>")`
calls for other peers (e.g. `react-dom` requiring `react`) are rewritten to imports of the shared peer, since
a browser has no `require`.

The consumer app does **not** need to do anything special — the plugin handles resolution, bundling,
and publishing automatically. The consumer should still list the peer dep in its own `dependencies`
(e.g. `"@reduxjs/toolkit": "catalog:"` in `@tutorial/entry/package.json`) so that pnpm installs it
and the monorepo's version governance applies.

## The `manifest.json`

Written to `<outDir>/manifest.json`. It maps each library and peer name to its export sections, and
each section to its `import` file (relative to the build output):

```json
{
	"@endjinn/design": {
		".": "lib/design_a1b2c3d4/index.js"
	},
	"@endjinn/util": {
		".": "lib/util_a1b2c3d4/index.js"
	},
	"rxjs": {
		".": "peer/rxjs@7.8.2.js"
	}
}
```

A consumer can read the manifest to discover the published libraries and peers and import the right
entry without hard-coding paths. Note that a peer maps to its single bundled file
(`peer/<name>@<version>.js`), not to a folder of source files.

## The import map

The plugin generates an import map (inline in `index.html` and as `<outDir>/importmap.json`) that
maps every bare specifier to its published relative URL:

```json
{
	"imports": {
		"@endjinn/design": "./lib/design_a1b2c3d4/index.js",
		"@endjinn/util": "./lib/util_a1b2c3d4/index.js",
		"rxjs": "./peer/rxjs@7.8.2.js"
	}
}
```

This is injected as `<script type="importmap">` into the `<head>` of the built HTML (via Vite's
`transformIndexHtml` hook). The browser uses it to resolve bare specifiers in the published ESM
modules at runtime, without any bundler. The `./` prefix makes the URLs relative to the document's
base URL, which works with `base: "./"` and any sub-path deployment.

## Usage

In the consuming project's `vite.config.ts`:

```ts
import { defineConfig } from "vite";
import publishLib from "@endjinn/vite-plugin-publish-lib";

export default defineConfig({
	root: "src",
	base: "./",
	build: { outDir: "../dist", emptyOutDir: true },
	plugins: [publishLib({ libraries: ["@endjinn/design"] })],
});
```

In a workspace package add the plugin to `devDependencies`:

```json
{
	"devDependencies": {
		"@endjinn/vite-plugin-publish-lib": "workspace:*"
	}
}
```

## Options

| Option      | Type       | Default | Notes                                                                              |
| ----------- | ---------- | ------- | ---------------------------------------------------------------------------------- |
| `libraries` | `string[]` | —       | **required** — package names to publish (e.g. `["@endjinn/design", "@endjinn/engine"]`) |
| `peers`     | `string[]` | `[]`    | Extra third-party packages to **bundle** (not copy) into `peer/<name>@<version>.js`, alongside the auto-collected peers (e.g. `["zone.js"]`). Subpath entries are allowed (e.g. `["react", "react/jsx-runtime", "react-dom", "react-dom/client"]`) |
| `outputDir` | `string`   | `lib`   | Sub-directory (relative to the build `outDir`) the libraries are published into    |

## Dev-server serving

During `vite dev`, the plugin registers a middleware that serves `manifest.json`, `importmap.json`,
the published libraries, and the bundled peers from the build `outDir`. This means
`http://localhost:5173/manifest.json`, `http://localhost:5173/lib/<name>_<id>/…`, and
`http://localhost:5173/peer/<name>@<version>.js` are accessible during development, even though the
dev server normally only serves files from `root`.

The middleware only exposes `manifest.json`, `importmap.json`, the `outputDir` sub-directory, and
the `peer` sub-directory — not the app's own build artifacts in `dist/`.

## Notes

- During build, the plugin runs in the `writeBundle` hook, after the host app's own output is
  written, so it does not interfere with (or get wiped by) `emptyOutDir`.
- During dev, the plugin runs in the `configureServer` hook and serves the published files via a
  middleware.
- A library or peer that cannot be resolved, has no `package.json`, or has no `exports` field is
  skipped with a warning — the build still succeeds. A peer whose bundle fails is likewise skipped
  with a warning.
- The copy of workspace libraries is driven by their `exports` field, so a package's internal
  (non-exported) files are not published. Add an export section to a package's `package.json` to
  publish more of it.
- Peer bundles are cached in `tool/vite-plugin-publish-lib/build/` (git-ignored), keyed by
  `name@version`. To force a re-bundle, delete that folder (or the specific `<name>@<version>.js`
  file). Bumping a peer's version automatically produces a new bundle under the new file name.
- The import map is injected into `<head>` via Vite's `transformIndexHtml` hook. If your project
  already has an import map, the plugin's entries are additive (the browser merges multiple import
  maps, with earlier ones taking precedence for duplicate keys).
- Peer dependencies are resolved via `node_modules` lookup first, then Node.js module resolution as
  a fallback (handles pnpm's isolated layout where peers live in the consuming lib's
  `node_modules` rather than the host project's).
