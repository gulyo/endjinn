# @endjinn/util

Shared utility helpers for the EnDjinn ecosystem.

The package contains small, reusable helpers used across the ecosystem. Shared types come from
[`@endjinn/interface`](../interface).

| Export (`src/`)                                                          | Purpose                                                                                                       |
| ------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------- |
| `tool/Counter`                                                           | Integer counter with a `step`; `next()`, `value`, infinite consuming (async) iteration. For message ordering. |
| `tool/commandHeader`                                                     | `pUid` + `timestamp` header every Command needs: spread it into a Command DTO.                                |
| `tool/generatePUid`                                                      | Default PUid (UUID v4) generator.                                                                             |
| `tool/ErrorBase`                                                         | Abstract base of the ecosystem's errors (`name` and `message` default to the class name).                     |
| `tool/addressProviderIdentical`                                          | Default `AddressProviderOverride`: returns the address, filling in the default domain / key.                  |
| `tool/logger`                                                            | Shared `tslog` logger.                                                                                        |
| `constant/` (`DEFAULT_DOMAIN`, `DEFAULT_KEY`, `DEFAULT_RENDERER_WEIGHT`) | Defaults for Providers and the Renderer ordering in Areas.                                                    |

## Usage

In each consuming project's `package.json`, add it as a workspace dependency:

```json
{
	"dependencies": {
		"@endjinn/util": "workspace:*"
	}
}
```

Then import the utilities:

```ts
import {} from /* utilities */ "@endjinn/util";
```

## Build

- source in `src/`, ESM output + `.d.ts` in `dist/`;
- the JavaScript is packaged with Vite (library mode, workspace dependencies
  kept external); the declarations are emitted by the repo's TypeScript 7 (`tsconfig.build.json`);
- dual Node.js / browser: no Node globals (`@endjinn/eslint/library` lints
  with `globals.browser` only).
