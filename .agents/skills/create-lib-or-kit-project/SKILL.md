---
name: create-lib-or-kit-project
description: Use when creating a new project (package) in lib/ or kit/, or when you need the exact shape of a lib/kit package - package.json, tsconfigs, eslint and vite config, ProvidableLibrary entry point (registerProvidableConstructors), React-kit variations, and the docs to update. Not for tutorial steps (see create-tutorial-step).
---

# create-lib-or-kit-project

Libs (`lib/`, generic contracts and base classes) and kits (`kit/`, concrete implementations) share one layout. Both
are dual Node/browser, bundled by Vite in library mode, and always npm-publishable. Root `AGENTS.md` rules still apply
(one export per file, barrels, tabs, double quotes, `catalog:` versions).

## Steps

1. **Copy a sibling** as the template: `lib/engine` (lib), `kit/kitModuleEssential` (kit), `kit/kitRendererEssentialReact`
   (React kit). Do not copy `dist/`, `node_modules/`, `.turbo/`.
2. Rename: `package.json` `name` (`@endjinn/<kebab-name>`), `description`, README. Folder is camelCase (`kitFooEssential`).
3. Files (all required): `package.json`, `README.md`, `eslint.config.ts`, `tsconfig.json`, `tsconfig.build.json`,
   `vite.config.ts`, `src/index.ts`.
4. Install and verify from the repo root: `pnpm install`, then
   `pnpm --filter <package> run lint`, `run check-types`, `run build` - all must pass with zero errors.
5. Docs in the same change (see "Docs" below).

## File contents

`package.json` - keep this shape exactly (version `0.1.0`, MIT, `private: false`):

```json
{
	"name": "@endjinn/<kebab-name>",
	"version": "0.1.0",
	"description": "<one sentence>",
	"license": "MIT",
	"type": "module",
	"main": "dist/index.js",
	"types": "dist/index.d.ts",
	"exports": {
		".": {
			"@endjinn/source": "./src/index.ts",
			"types": "./dist/index.d.ts",
			"import": "./dist/index.js"
		}
	},
	"files": ["dist"],
	"sideEffects": false,
	"scripts": {
		"build": "vite build && tsc -p tsconfig.build.json",
		"check-types": "tsc -p tsconfig.json",
		"lint": "eslint --fix ."
	},
	"repository": { "type": "git", "url": "gitea@gitea.gulyo:gulyo/endjinn.git" },
	"private": false,
	"dependencies": { "@endjinn/interface": "workspace:*" },
	"devDependencies": {
		"@endjinn/eslint": "workspace:*",
		"@endjinn/prettier": "workspace:*",
		"@endjinn/typescript": "workspace:*",
		"@endjinn/util": "workspace:*",
		"@endjinn/vite-config": "workspace:*",
		"eslint": "catalog:",
		"prettier": "catalog:",
		"typescript": "catalog:",
		"vite": "catalog:"
	}
}
```

- Runtime deps: `workspace:*`; anything else `catalog:` (add the entry to `pnpm-workspace.yaml` in the same change).
- Third-party runtimes the package wraps (`rxjs`, `redux`, `react`, `react-markdown`, ...) are
  **`peerDependencies`** (`catalog:`, also in `devDependencies`), never bundled.

`vite.config.ts`:

```ts
import { defineLibraryConfig } from "@endjinn/vite-config";
import { defineConfig } from "vite";
import packageJson from "./package.json" with { type: "json" };

export default defineConfig(defineLibraryConfig({ packageJson }));
```

`tsconfig.json` (`include`: `["src", "eslint.config.ts", "vite.config.ts"]`):

```json
{
	"$schema": "https://json.schemastore.org/tsconfig",
	"extends": "@endjinn/typescript/library.json",
	"compilerOptions": { "noEmit": true },
	"include": ["src", "eslint.config.ts", "vite.config.ts"]
}
```

`tsconfig.build.json`: extends `./tsconfig.json`, `noEmit: false`, `emitDeclarationOnly: true`, `rootDir: "src"`,
`outDir: "dist"`, `include: ["src"]`.

`eslint.config.ts`: `import Library from "@endjinn/eslint/library"; export default Library;`

## React kit variations

- `tsconfig.json` extends `@endjinn/typescript/library-react.json`; `eslint.config.ts` imports `@endjinn/eslint/react`.
- `react`, `react-dom` (and other third-party runtimes) are `peerDependencies` + `devDependencies` (+ `@types/react`,
  `@types/react-dom`). `defineLibraryConfig` externalizes peers and their subpaths.
- CSS modules: add `@endjinn/stylelint` devDependency, `stylelint.config.ts`, `stylelint: true` in
  `defineLibraryConfig({ packageJson, stylelint: true })`, add `stylelint.config.ts` to tsconfig `include`, and the lint
  script `eslint --fix . && stylelint --fix --allow-empty-input "**/*.css"`.
- Every consuming app lists the peers in its `devDependencies` and in `publishLib`'s `peers` (`tutorial/entry/vite.config.ts`).

## `ProvidableLibrary` entry point

Every kit (and any lib that registers Providables) implements `ProvidableLibrary` from `@endjinn/interface`.

`src/registerProvidableConstructors.ts` - no-op shape before any implementation exists:

```ts
import { type ProvidableLibrary } from "@endjinn/interface";

export const registerProvidableConstructors: ProvidableLibrary["registerProvidableConstructors"] = (args) => {
	return args.providers;
};
```

Use `ProvidableLibrary<TLibraryArgs>` when the kit needs loader args (`lib/stateRedux/src/registerProvidableConstructors.ts`).

`src/index.ts`:

```ts
import type { ProvidableLibrary } from "@endjinn/interface";
import { registerProvidableConstructors } from "./registerProvidableConstructors";

export { registerProvidableConstructors } from "./registerProvidableConstructors";

const library: ProvidableLibrary = {
	registerProvidableConstructors,
};

export default library;
```

Adding concrete classes and registering them: `providable-implementation` skill.

| Kit                            | Registered into                                |
|:-------------------------------|:-----------------------------------------------|
| `kit-block-essential`          | `Registry<Block>` - `ProviderName.BLOCK`       |
| `kit-module-essential`         | `Registry<Module>` - `ProviderName.MODULE`     |
| `kit-renderer-essential-react` | `Registry<Renderer>` - `ProviderName.RENDERER` |
| `kit-trigger-essential`        | `Provider<Trigger>` - `ProviderName.TRIGGER`   |

Consumers call the **named** export with the fully set up provider set; every supported call shape (`{ providers }`,
`{ providers, domain }`, `{ providers, libraryArgs }`) is shown in `tutorial/entry/src/logic/initEntry.ts`.
If a calling convention changes, update `tutorial/entry` in the same change.

## Docs (same change)

- Package `README.md`: what it is, usage (workspace dependency snippet), build notes. Kit: the implementation list
  (`kit-docs-sync` skill keeps it current).
- Section member table: `lib/README.md` or `kit/README.md` (one sentence of purpose); kit registration table in
  `kit/AGENTS.md`.
- Consuming apps: add to `tutorial/entry` `package.json` and the `publishLib` `libraries` list when it must load there.
- Only create a package `AGENTS.md` (+ `CLAUDE.md` containing `@AGENTS.md`) when it has package-specific rules.
