# @endjinn/dependency-injection

Dependency injection framework for the Endjinn ecosystem.

The package provides the runtime that registers and provides
[`Providable`](../interface) instances. Shared types come from
[`@endjinn/interface`](../interface), specifically the `injection` module
(`Provider`, `ProviderKey`, `Providable`, `PUid`, `Disposable`).

## Usage

In each consuming project's `package.json`, add it as a workspace dependency:

```json
{
	"dependencies": {
		"@endjinn/dependency-injection": "workspace:*"
	}
}
```

Then import the dependency injection framework:

```ts
import { /* dependencyInjection */ } from "@endjinn/dependency-injection";
```

## Build

- source in `src/`, ESM output + `.d.ts` in `dist/`;
- the JavaScript is packaged with Vite (library mode, workspace dependencies
  kept external); the declarations are emitted by the repo's TypeScript 7
  (`tsconfig.build.json`);
- dual Node.js / browser: no Node globals (`@endjinn/eslint/library` lints
  with `globals.browser` only).
