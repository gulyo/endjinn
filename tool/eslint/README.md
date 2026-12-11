# @endjinn/eslint

Shared ESLint (flat config) presets for the EnDjinn Turborepo monorepo.
Every preset is a TypeScript file and composes the shared base, which also:

- runs **Prettier as a lint rule** (`prettier/prettier`) with the shared
  [`@endjinn/prettier`](../prettier) options, so lint and format never drift;
- turns off every rule that conflicts with Prettier (via
  `eslint-config-prettier`);
- applies the house rule `endjinn/ts-file-length`: **TypeScript files stay
  under 200 lines of code** — import statements and comments do not count;
- uses strict, type-checked `typescript-eslint` (same strictness spirit as
  `@endjinn/typescript`).

| Config       | Extends | Purpose                                                         |
|--------------|---------|-----------------------------------------------------------------|
| `base.ts`    | —       | Shared ESLint + TS + Prettier rules for every project           |
| `library.ts` | base    | Pure TS libraries usable from **both** Node.js and browser apps |
| `node.ts`    | base    | Node.js runtime projects (Node latest LTS)                      |
| `react.ts`   | base    | Browser apps using React (built with Vite)                      |
| `angular.ts` | base    | Browser apps using Angular (built with the Angular CLI)         |

There is deliberately **no `vite.ts`**: Vite needs no ESLint of its own. A
Vite project's Node.js side (e.g. `vite.config.ts`) lints with `node.ts`, its
browser code with `react.ts`.

## Usage

In each project's `package.json`, add the shared configs as a workspace
dependency:

```json
{
	"devDependencies": {
		"@endjinn/eslint": "workspace:*",
		"prettier": "catalog:"
	}
}
```

Then create the project's typed `eslint.config.ts` and point it at the preset:

```ts
// lib/some-pkg/eslint.config.ts  (library)
import base from "@endjinn/eslint/library";

export default base;

// app/api/eslint.config.ts  (Node.js)
import base from "@endjinn/eslint/node";

export default base;

// app/web/eslint.config.ts  (React + Vite)
import base from "@endjinn/eslint/react";

export default base;

// app/admin/eslint.config.ts  (Angular)
import base from "@endjinn/eslint/angular";

export default base;
```

Run ESLint from the project root (so `typescript-eslint`'s project service finds
the project's `tsconfig.json`):

```sh
pnpm exec eslint .
pnpm exec eslint --fix .   # auto-fixes, including Prettier formatting
```

## Conventions the presets enforce

- **Formatting**: Prettier with the shared `@endjinn/prettier` options (double quotes, tabs, width 120, LF, trailing
  commas) — identical to a
  direct `prettier --check` run. A project-local `.prettierrc` cannot
  override shared options (they are passed as explicit rule options), but it
  can still add Prettier-specific extras.
- **File length**: `endjinn/ts-file-length` (base) keeps TypeScript files
  under **200 lines of code**, excluding import/re-export statements and
  comment lines. Split larger modules instead of raising the limit.
- **Commented-out code**: `conventions/no-commented-code` (base, from
  [`eslint-plugin-conventions`](https://www.npmjs.com/package/eslint-plugin-conventions))
  warns on commented-out code — delete it and let version control keep the
  history (SonarQube RSPEC-125).
- **`TODO`/`FIXME` comments**: `no-warning-comments` (base) warns when a
  comment *starts* with the `TODO` or `FIXME` term.
- **Expiring TODOs**: `conventions/expiring-todo-comments` (base, error)
  flags `TODO [condition]: …` comments whose condition is now due — a
  `[YYYY-MM-DD]` date, `[>=X.Y.Z]` package version, `[engine:node@>=X]`, or a
  `[+package]`/`[-package]` dependency.
- **Magic numbers**: `conventions/no-magic-numbers` (base, error) flags bare
  numeric literals — except `−1,0,1,2`, array indexes, loop bounds,
  `.length` comparisons, default values, enum members and exported constants.
- **Filename case**: `unicorn/filename-case` (base, error) enforces **PascalCase** for class/interface files (named
  after the exported entity,
  e.g. `SourceRxJs.ts` for `class SourceRxJs`) and **camelCase** for
  function/constant files (e.g. `generatePUid.ts`); `index.*` barrels and the
  tool-fixed `vite-env.d.ts` are exempt.
- **DOM text access**: `conventions/prefer-dom-node-text-content` (react +
  angular presets, error) prefers `textContent` over `innerText`.
- **Libraries**: no Node globals (`process`, …) — `globals.browser` only —
  so dual-environment libraries cannot silently depend on Node APIs.
- **Node.js**: `globals.node` available; explicit `.js` extensions in
  imports are enforced by the TS presets, not here.
- **React**: the `react` + `react-hooks` recommended rule sets (React 17+ automatic JSX runtime) and Fast Refresh safety
  (`react-refresh/only-export-components`, warning level). The React version is pinned (`settings.react.version`)
  because `eslint-plugin-react@7` cannot auto-detect it under ESLint 10; keep it in sync with the `react` catalog
  entry. In `*.tsx` / `*.jsx` files functions may also be PascalCase (function components); the shared options live in
  `namingConvention.constant.ts`, the React variant in `reactNamingConvention.constant.ts`.
- **Angular**: the `@angular-eslint` recommended rules for TypeScript (`prefer-inject`, `prefer-standalone`, lifecycle
  rules, …), Angular
  template rules for `*.html` and for inline templates (extracted by the
  `extract-inline-html` processor), and explicit `parser: "angular"` for
  Prettier so templates are formatted as HTML. `class-methods-use-this` is
  off (Angular classes use plain methods heavily).

## Notes on the toolchain

- **Typed configs**: ESLint ≥ 9.22 (and v10) load `eslint.config.ts` and TS
  presets natively (via `jiti`); Prettier ≥ 3.6 loads `index.ts` configs.
- **Two TypeScript APIs**: `typescript-eslint` (and `ts-api-utils`) cannot
  run on the TypeScript 7 native compiler, so `@endjinn/eslint` pins the
  classic `typescript@6` API through the named catalog
  `catalogs.typescript-classic` (see `pnpm-workspace.yaml`). The repo's `tsc`
  keeps using TypeScript 7 — they run side by side.
- **Version governance**: all versions live in the `catalog:` / `catalogs:`
  sections of `pnpm-workspace.yaml`; projects reference them with
  `catalog:` / `catalog:<name>`.
