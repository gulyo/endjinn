# @endjinn/vite-plugin-publish-lib

Vite plugin (tool convention — raw `.ts`, `main` points at `index.ts`) that publishes a set of
workspace libraries into the host project's build output, so a built app ships its design-system /
library dependencies as a predictable, self-describing folder.

During `vite build` it copies, for every library in `libraries`, the files referenced by that
library's `package.json` `exports` field (the public API) into `<outDir>/<outputDir>/<name>/`, and
writes a `manifest.json` into `<outDir>` mapping each library to its `exports.<section>.import`
files.

**It does not build the libraries.** It only copies their already-built `dist/` files. Turbo
(`dependsOn: ["^build"]`) guarantees the libraries are built before the host project, so their
`dist/` folders exist by the time this runs. Runtime dependencies are **not** inlined — the host
app provides them (they are already in the host app's `dependencies`).

## What it copies

For each export section (`.`, `./sub`, …) of a library's `exports` field, the plugin starts from:

- the `import` file (the ESM entry, e.g. `dist/index.js`)
- the `types` file (the declarations, e.g. `dist/index.d.ts`)

…then takes the **transitive closure** of their relative references, so it also pulls in:

- the `.map` sibling of every file it copies (if present)
- the whole **declaration graph** — every `.d.ts` the `types` file re-exports or imports
  (e.g. `Design.d.ts`, `theme/index.d.ts`, `theme/themeDto*.d.ts`)
- any **code-split chunks** the `import` files depend on (e.g. `dist/chunk-abc.js`)

This keeps the copy precise (only the public API and what it references — not a library's internal,
non-exported files) while guaranteeing nothing the public API depends on is dropped, so the published
folder is a complete, self-consistent module for both JS and TypeScript consumers.

Everything lands under `<outDir>/<outputDir>/<name>/`, preserving each file's path relative to the
deepest common directory of the copied set (the "dist root"), so a lib whose entries live in `dist/`
is published as `<outputDir>/<name>/…` rather than `…/<name>/dist/…`. `<name>` is the package name
without its scope (`@endjinn/design` → `design`).

## The `manifest.json`

Written to `<outDir>/manifest.json`. It maps each library name to its export sections, and each
section to its `import` file (relative to the build output):

```json
{
	"@endjinn/design": {
		".": "lib/design/index.js"
	},
	"@endjinn/engine": {
		".": "lib/engine/index.js",
		"./block": "lib/engine/block.js"
	}
}
```

A consumer can read the manifest to discover the published libraries and import the right entry
without hard-coding paths.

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
| `outputDir` | `string`   | `lib`   | Sub-directory (relative to the build `outDir`) the libraries are published into    |

## Notes

- The plugin runs in the `writeBundle` hook, after the host app's own output is written, so it
  does not interfere with (or get wiped by) `emptyOutDir`.
- A library that cannot be resolved, has no `package.json`, or has no `exports` field is skipped
  with a warning — the build still succeeds.
- The copy is driven by the `exports` field, so a library's internal (non-exported) files are not
  published. Add an export section to a library's `package.json` to publish more of it.
