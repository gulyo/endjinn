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
- `input` — `ModuleInput`: an input field. Extends the `primitive` payload (`primitive` is the value, `label` the
  label) with the optional attributes of an HTML 5 `input` element (`type`, `placeholder`, `min`, `max`, `step`,
  `required`, …). The value is JSON serializable: `boolean` (checkbox), `number | null` (number, range), `string`;
- `layout` — `ModuleLayout`: per-Area state of a Layout (`displayFormat`);
- `markdown` — `ModuleMarkdown` (registered under `KeyModuleEssential.MARKDOWN`, a **class**, not only interfaces):
  streamed Markdown. The payload holds the committed text (`primitive`), the waiting `chunks` (keys: `Date.now()`
  timestamps, made strictly increasing), `complete` (`undefined` static, `false` streaming, `true` ended) and
  `fadingDisabled` (bypasses typing and fade-in). Two operations, both computed from the current state in one
  synchronous step: `update({ chunk })` (an `UPDATE_RENDERABLE` payload) appends a chunk, `commitChunk(maxLength)` moves
  the earliest chunk - or, when longer than `maxLength` (20), its first word - from `chunks` to `primitive`. The
  `markdown` Renderer calls `commitChunk` on a timer to type the text;
- `toast` — `ModuleToast` (registered under `KeyModuleEssential.TOAST`, a **class**): temporary messages for the user.
  The payload holds the `visible` Toasts, the `queue` of waiting ones, `maxVisible` (default 2), `defaultTimeout` (ms,
  the Renderer defaults it to 5000) and the anchor `corner`. A Toast (`ModuleToastItem`) has a `message`, a `variant`
  (`info` / `success` / `warning` / `error`), `dismissible`, `timeout` and `noTimeout` (never expires). Two
  operations: `update({ toast })` appends a new Toast to `queue` (the Module assigns the ascending `id`),
  `update({ dismiss })` removes one by `id`; `admit()` moves waiting Toasts into `visible` while there is room. The
  `toast` Renderer calls `admit` and removes expired Toasts;
- `outlet` — `ModuleOutlet`: active Renderer, labels, read-only flags (`rendererReadOnlyMap`) and selector flag of an outlet Renderer;
- `primitive` — `ModulePrimitive`: a primitive value with an optional label;
- `sendData` — `ModuleSendData`: a button (`label`, optional `disabled`, `name`, `type`) plus the optional `action`
  `Alias` that the `sendData` Renderer stores in the `DATA` Message it transmits.

`registerProvidableConstructors` registers the Module classes under `ProviderName.MODULE`. They extend the `Module`
registered under the default key (e.g. the Redux one of `@endjinn/state-redux`), so register this kit **after** the
state management library.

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
