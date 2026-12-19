# @endjinn/engine

Core engine logic for the EnDjinn ecosystem.

The package contains the runtime engine that drives EnDjinn web applications.
Shared types come from [`@endjinn/interface`](../interface).

## Usage

In each consuming project's `package.json`, add it as a workspace dependency:

```json
{
	"dependencies": {
		"@endjinn/engine": "workspace:*"
	}
}
```

Then import the engine:

```ts
import { /* engine */ } from "@endjinn/engine";
```

## Processors

Commands are handled by Processors, registered by `registerProvidableConstructors` under `KeyProcessor` and listed
by `getDefaultProcessorList`:

- `createRenderable` — `CREATE_BLOCK` / `CREATE_MODULE`;
- `createRenderer` — `CREATE_RENDERER`. When the parent Renderer is a Layout (`isLayout` type guard in
  `control/typeguard`) and the Command specifies `area` or `weight`, it instructs an `ASSIGN_RENDERER_TO_AREA` Command;
- `assignRendererToArea` — `ASSIGN_RENDERER_TO_AREA`: finds the parent Layout of `path` and calls its
  `assignRendererToArea`; ignored when the parent is not a Layout;
- `updateRenderable` — `UPDATE_RENDERABLE`;
- `debug` — logs every Command.

## Build

- source in `src/`, ESM output + `.d.ts` in `dist/`;
- the JavaScript is packaged with Vite (library mode, workspace dependencies
  kept external); the declarations are emitted by the repo's TypeScript 7 (`tsconfig.build.json`);
- dual Node.js / browser: no Node globals (`@endjinn/eslint/library` lints
  with `globals.browser` only).
