# @endjinn/stylelint

Shared [Stylelint](https://stylelint.io) configuration of the EnDjinn monorepo, as a TypeScript file that Stylelint
loads natively (`main` points at `index.ts`, no build step).

## Usage

A project adds `@endjinn/stylelint`, `stylelint` and `vite-plugin-stylelint` as `devDependencies` and creates:

```ts
// stylelint.config.ts
import config from "@endjinn/stylelint";

export default config;
```

Add `stylelint.config.ts` to the project's `tsconfig.json` `include` (ESLint's project service requires it), and
run it from the `lint` script: `eslint --fix . && stylelint --fix --allow-empty-input "**/*.css"`.

In `vite.config.ts`, enable the plugin through the shared Vite preset (`@endjinn/vite-config`): pass
`stylelint: true` to `defineLibraryConfig` (apps have it on by default). The preset registers `vite-plugin-stylelint`
with `VITE_PLUGIN_STYLELINT_OPTIONS`, exported from `@endjinn/stylelint/vite`.

## Rules in force

| Rule                                                                                                                                  | Setting                                                                                                                                |
| ------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `stylelint-config-standard`                                                                                                           | Base. Formatting is Prettier's job.                                                                                                    |
| `declaration-property-unit-disallowed-list`                                                                                           | No `px` anywhere (root rule: relative units). Negate with `calc(-1 * var(...))`, not `calc(0px - ...)`.                                |
| `scale-unlimited/declaration-strict-value`                                                                                            | Colors, `z-index`, `font`, `font-family` and `font-size` must come from design-system variables or a function such as `hsl(var(...))`. |
| `selector-class-pattern`, `custom-property-pattern`                                                                                   | Off — BEM-style class names and `--edj-*` tokens are used.                                                                             |
| `value-keyword-case`, `color-function-alias-notation`, `alpha-value-notation`, `import-notation`, `custom-property-empty-line-before` | Off — they conflict with the existing stylesheets (font family names, `hsla()`, string `@import`, grouped tokens).                     |

`dist/` is ignored. Where a rule is wrong for a single declaration, use `stylelint-disable-next-line <rule> -- <why>`.

## Vite plugin options

`VITE_PLUGIN_STYLELINT_OPTIONS` keeps the plugin **silent in dev** (`dev: false`, no warnings, no overlay): style
warnings are read in the IDE. `vite build` lints the whole project once (`lintOnStart`) and **fails on errors**.

`include` / `exclude` are root-relative globs on purpose: `tutorial/entry` sets Vite's `root` to `src`, so the
plugin's default `src/**` would match nothing there. `lintOnStart` is required because stylesheets pulled in through
`@import` are inlined and never reach the plugin as modules of their own.

The plugin writes `.stylelintcache` files; they are git-ignored.
