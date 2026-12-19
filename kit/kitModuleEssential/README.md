# @endjinn/kit-module-essential

Essential `Module` implementations for the EnDjinn ecosystem.

A kit implements frequently used EnDjinn elements as concrete, specific
implementations of the generic interfaces / base classes / default classes
from `lib/`: the `Module` implementations in this package will descend from
the generic `Module` base classes shipped by
[`@endjinn/dependency-injection`](../dependencyInjection) (e.g.
`createModuleBase`, `createModuleDefault`), while shared types come from
[`@endjinn/interface`](../interface).

Modules (payload interfaces, exported from `src/interface/<name>/`; each has `Module<name>`, `Module<name>Dto` and
`Module<name>Payload`):

- `image` — `ModuleImage`: an image as an url **or** a base64 data url (`url` / `base64`), plus the attributes of an
  HTML `img` element (`alt`, `width`, `loading`, `srcSet`, …) and CSS fit properties (`objectFit`, `objectPosition`,
  `aspectRatio`);
- `layout` — `ModuleLayout`: per-Area state of a Layout (`displayFormat`);
- `outlet` — `ModuleOutlet`: active Renderer, labels and selector flag of an outlet Renderer;
- `primitive` — `ModulePrimitive`: a primitive value with an optional label.

## Usage

In each consuming project's `package.json`, add it as a workspace dependency:

```json
{
	"dependencies": {
		"@endjinn/kit-module-essential": "workspace:*"
	}
}
```

Then import the kit:

```ts
import {} from /* kit */ "@endjinn/kit-module-essential";
```

## Build

- source in `src/`, ESM output + `.d.ts` in `dist/`;
- the JavaScript is packaged with Vite (library mode, workspace dependencies
  kept external); the declarations are emitted by the repo's TypeScript 7 (`tsconfig.build.json`);
- dual Node.js / browser: no Node globals (`@endjinn/eslint/library` lints
  with `globals.browser` only);
- the package is always kept ready to be published to npm.
