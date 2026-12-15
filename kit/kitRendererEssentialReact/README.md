# @endjinn/kit-renderer-essential-react

Essential React `Renderer` implementations for the EnDjinn ecosystem.

A kit implements frequently used EnDjinn elements as concrete implementations of the generic interfaces / base
classes from `lib/`; shared types come from [`@endjinn/interface`](../../lib/interface).

This kit differs from the other kits in being a **React** project: `react` and `react-dom` are **peer
dependencies** (versions from the pnpm catalog). The consuming app provides them — the same way it provides the
libraries, via the importmap written by `@endjinn/vite-plugin-publish-lib` (list `react`, `react/jsx-runtime`,
`react-dom`, `react-dom/client` in its `peers`).

Implementations (registered by `registerProvidableConstructors` under `KeyRendererEssential`):

- `outlet` — renders null or one of the Renderers managed by it (`ModuleOutletPayload`);
- `text` — displays the primitive of a `ModulePrimitive` Module as text, with its optional label. The Module is
  bound through the `text` alias (`aliasMap: { text: [...path] }`).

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

## Build

- source in `src/`, ESM output + `.d.ts` in `dist/`;
- the JavaScript is packaged with Vite (library mode, workspace dependencies and React peers — including subpaths
  like `react/jsx-runtime` — kept external); the declarations are emitted by the repo's TypeScript 7
  (`tsconfig.build.json`);
- `tsconfig.json` extends `@endjinn/typescript/library-react.json` (`jsx: react-jsx`), `eslint.config.ts` uses
  `@endjinn/eslint/react`;
- the package is always kept ready to be published to npm.
