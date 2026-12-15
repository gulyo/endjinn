# @endjinn/vite-config

Shared [Vite](https://vite.dev) configuration presets of the EnDjinn monorepo — the Vite counterpart of
`@endjinn/typescript`. Like the other tool packages it ships **raw TypeScript** (`main` is `index.ts`, no build step),
loaded natively by Node from a project's `vite.config.ts`; therefore the relative imports inside this package keep the
`.ts` extension, and the `@endjinn/typescript` presets set `allowImportingTsExtensions`.

## Presets

| Preset                 | For                                                 | What it sets                                                                                                                |
| ---------------------- | --------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| `defineLibraryConfig`  | every library in `lib/`, `kit/`, and tutorial steps | One ES module `dist/index.js` + sourcemaps, `dependencies` / `peerDependencies` external, CSS modules with injected styles. |
| `defineAppReactConfig` | React browser apps (`tutorial/entry`)               | `src` as root, `../dist` output, `@vitejs/plugin-react`, dev resolution of workspace libraries to their source.             |

```ts
// library: vite.config.ts
import { defineLibraryConfig } from "@endjinn/vite-config";
import { defineConfig } from "vite";
import packageJson from "./package.json" with { type: "json" };

export default defineConfig(defineLibraryConfig({ packageJson }));
```

```ts
// app: vite.config.ts
import { defineAppReactConfig } from "@endjinn/vite-config";
import { defineConfig } from "vite";

export default defineConfig(defineAppReactConfig({ plugins: [] }));
```

Options (both presets): `plugins` — project-specific plugins appended after the shared ones; `stylelint` — lint the
project's stylesheets during `vite build` with the options of `@endjinn/stylelint` (library default `false`, app
default `true`; the project needs a `stylelint.config.ts`, see [`@endjinn/stylelint`](../stylelint)). A library also
takes `packageJson`.

## Decisions

- **`external` is derived from `package.json`** (`createExternal`): the package itself, its `dependencies` and its
  `peerDependencies`, including their subpaths (`react/jsx-runtime`). A manifest without `dependencies` or
  `peerDependencies` is valid. Imports of `devDependencies` are bundled.
- **CSS modules** are enabled in both presets (`css.modules`: class names `<class>__<hash>`). Name stylesheets
  `*.module.css`; the `@endjinn/typescript` React presets declare that module type.
- **Library styles are injected into the JS bundle** (`vite-plugin-css-injected-by-js`), not emitted as a separate
  `.css` file. Libraries reach the app through `@endjinn/vite-plugin-publish-lib`, which copies only the files that
  `exports` and the JS imports point to — a separate stylesheet would be silently dropped and the components would be
  unstyled. The price is runtime style injection instead of a cacheable stylesheet.
- **Presets stay presets.** Project-specific plugins (for example the JSON-schema generator in `lib/interface` or
  `publishLib` in `tutorial/entry`) are passed in through `plugins`; do not fork a project-local copy of the shared
  options.
