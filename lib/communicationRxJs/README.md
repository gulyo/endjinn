# @endjinn/communication-rxjs

RxJS-backed communication primitives for the Endjinn ecosystem.

The package implements the `communication` contracts from
[`@endjinn/interface`](../interface) on top of RxJS, so Endjinn's high-level
`Source` / `Observable` model (`subscribe` returning an unsubscribable
`Observer` binding) sits directly on top of the standard RxJS streaming
pipeline.

Shared types come from [`@endjinn/interface`](../interface) (the `communication`
and `injection` modules). The RxJS runtime is a **peer dependency** — the
consuming project provides `rxjs`, and it is kept external in the published
bundle.

## Usage

`rxjs` is a peer dependency, so a consuming project must depend on it too. In
each consuming project's `package.json`, add both workspace dependencies:

```json
{
	"dependencies": {
		"@endjinn/communication-rxjs": "workspace:*",
		"rxjs": "^7.8.2"
	}
}
```

Then import the primitives:

```ts
import { RxSource } from "@endjinn/communication-rxjs";

const click = new RxSource<string>();
click.subscribe((label) => console.log(label));
click.next("submitted");
```

Chain RxJS operators on the raw stream:

```ts
click.observable.pipe(/* operators */).subscribe(/* ... */);
```

## Build

- source in `src/`, ESM output + `.d.ts` in `dist/`;
- the JavaScript is packaged with Vite (library mode, workspace dependencies
  and the `rxjs` peer dependency kept external); the declarations are emitted
  by the repo's TypeScript 7 (`tsconfig.build.json`);
- dual Node.js / browser: no Node globals (`@endjinn/eslint/library` lints
  with `globals.browser` only).
