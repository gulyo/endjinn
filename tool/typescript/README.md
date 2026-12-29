# @endjinn/typescript

Unified TypeScript compiler configurations for the EnDjinn Turborepo monorepo.
All configs are written for the latest TypeScript (7.x, the native compiler).

| Config                 | Extends | Purpose                                                                                               |
| ---------------------- | ------- | ----------------------------------------------------------------------------------------------------- |
| `base.json`            | —       | Shared strict, ESM-first options for every project                                                    |
| `library.json`         | base    | Pure TS libraries usable from **both** Node.js and browser apps                                       |
| `library-react.json`   | library | Libraries that ship or consume React `.tsx` source (e.g. tutorial steps using the React renderer kit) |
| `library-angular.json` | library | Libraries that ship or consume Angular source (e.g. tutorial steps using the Angular renderer kit)    |
| `node.json`            | base    | Node.js runtime projects (Node latest LTS)                                                            |
| `back.json`            | node    | Back-ends in `tutorial/back` (adds the `dom` lib for shared libs and `allowImportingTsExtensions`)    |
| `vite.json`            | base    | The Node.js side of a Vite project (e.g. `vite.config.ts`)                                            |
| `react.json`           | base    | Browser apps using React (built with Vite)                                                            |
| `angular.json`         | base    | Browser apps using Angular (built with the Angular CLI)                                               |

## Usage

In each project's `package.json`, add the shared configs as a workspace dependency:

```json
{
	"devDependencies": {
		"@endjinn/typescript": "workspace:*"
	}
}
```

Then extend the config that fits the project:

```
// lib/some-pkg/tsconfig.json  (library)
{ "extends": "@endjinn/typescript/library.json" }

// app/api/tsconfig.json  (Node.js)
{ "extends": "@endjinn/typescript/node.json" }

// app/web/tsconfig.json  (React + Vite)
{
  "extends": "@endjinn/typescript/react.json",
  "compilerOptions": { "outDir": "dist" },
  "include": ["src"]
}

// app/admin/tsconfig.json  (Angular)
{ "extends": "@endjinn/typescript/angular.json", "include": ["src"] }
```

Alternatively, use a relative path like
`"extends": "../../tool/typescript/base.json"` — no dependency needed, but it
does not work for projects outside this repository.

## Conventions the configs enforce

- **Libraries**: source lives in `src/`, output in `dist/`, ships ESM +
  `.d.ts`. A library `package.json` must declare `"type": "module"` and point
  `main` / `types` (or `exports`) into `dist/`. Set `rootDir` / `outDir` in
  the project's own `tsconfig.json` (e.g. `"rootDir": "src"`,
  `"outDir": "dist"`) — inherited relative paths resolve against the config
  they are declared in, so they cannot ship in a shared preset.
- **Node.js projects**: relative imports between local files must use explicit
  `.js` extensions (the package is ESM under `module: nodenext`).
- **Browser projects**: transpiled and bundled by the app tool; tsc only
  type-checks (`noEmit`).

## Why certain options are set

- **`base.json` — `strict`, `no*` quality flags**: every project in the monorepo
  gets the same type-safety baseline (`strict` already defaults to `true` in
  TS 7; declared explicitly for clarity and for tooling that still runs older TS).
- **`base.json` — `verbatimModuleSyntax`**: forces `import type` for
  type-only imports, which matches how the transpilers we use (esbuild/SWC)
  handle modules and keeps `isolatedModules` semantics consistent.
- **`base.json` — `types: []`**: TS 7 no longer auto-loads
  `node_modules/@types`; each preset lists exactly which `@types` packages the
  project gets (only `node.json` and `vite.json` add `"node"`). Add more in the
  project's own `tsconfig.json` (e.g. `"types": ["node", "vitest"]`).
- **`base.json` — `target: es2022`**: lowest baseline supported by Node latest LTS
  and all evergreen browsers; the lowest target in TS 7 in any case.
- **`library.json` — `module/moduleResolution: nodenext`** instead of the
  base `esnext`/`bundler`: forces explicit `.js` extensions on relative imports
  so the emitted ESM is valid when Node resolves it directly at runtime, while
  still being perfectly consumable by bundlers (Vite, Angular).
- **`library.json` — `lib: ["es2022", "dom"]`**: dual-environment libraries can
  use browser APIs. For Node-only libraries, override with
  `"lib": ["es2022"]` in the project. (`dom` already includes the former
  `dom.iterable` since TS 6.)
- **`library.json` — `declaration` / `declarationMap`**: libraries must ship
  `.d.ts` so their dependency projects can type-check them.
- **`library.json` — no `rootDir` / `outDir`**: inherited relative paths
  resolve against the config that declares them, so they must be set in the
  project's own `tsconfig.json` (e.g. `"rootDir": "src"`, `"outDir": "dist"`).
- **`node.json` / `vite.json` — `noEmit: true`**: Node latest runs TypeScript
  natively via type stripping, and Vite bundles its config itself — tsc only
  type-checks. If a project wants tsc-emitted JS instead, set
  `"noEmit": false` locally.
- **`react.json` / `angular.json` — `module: esnext`, `moduleResolution: bundler`**: browser apps are bundled, so
  imports resolve the way the bundler does; projects need no local override.
- **`library.json` / `react.json` — `allowImportingTsExtensions`**: the tool packages (`@endjinn/vite-config`, `@endjinn/vite-plugin-publish-lib`) ship raw `.ts` with `.ts`-extension imports, and every project type-checks its `vite.config.ts` against them. Safe because these projects only type-check (`noEmit`) or emit declarations.
- **`library-react.json` / `react.json` — `css-modules.d.ts`**: declares `*.module.css` imports (a `files` entry, inherited by the project), so CSS modules type-check without `vite/client`.
- **`library-react.json` — `jsx: react-jsx`**: `library.json` plus the React JSX runtime.
- **`library-angular.json`**: `library.json` plus the decorator options and `angularCompilerOptions` of `angular.json`.
- **`react.json` — `jsx: react-jsx`**: React 17+ automatic JSX runtime, no
  `React` import needed per file.
- **`angular.json` — `experimentalDecorators`**: Angular DI still uses
  decorator-based injection and requires this flag.
- **`angular.json` — `useDefineForClassFields: false`**: required so Angular
  template bindings and DI keep working with ES2022 class-field semantics;
  `ng new` sets the same.
- **`angular.json` — `angularCompilerOptions`**: strict Angular compiler checks (the same set used by newly generated
  Angular workspaces).

## TypeScript 7 notes

These presets rely on (or document) the new defaults of TypeScript 6/7, so they
will not work on older compiler versions:

- `strict` is on by default (explicit in `base.json` for clarity).
- Removed options never appear here: `target: es5`, `moduleResolution: node` /
  `classic`, `module: amd|umd|systemjs|none`, `baseUrl`, `outFile`,
  `downlevelIteration`, `esModuleInterop: false`.
- `moduleResolution` is always modern: `bundler` (base) or `nodenext`
  (Node-side configs).
- `types` defaults to `[]`: each config lists exactly which `@types` packages
  a project type against (`node` for Node-side configs). Add more, e.g.
  `"types": ["node", "vitest"]`, in the project's own `tsconfig.json`.
- `lib: ["dom"]` already includes the former `dom.iterable` — no need to list it.
