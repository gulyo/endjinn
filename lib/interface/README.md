# @endjinn/interface

Shared TypeScript interfaces used by the EnDjinn monorepo projects.

The package exists so application and tooling projects share one canonical
source of types instead of duplicating them:

```ts
import type {} from /* ... */ "@endjinn/interface";
```

## Usage

In each consuming project's `package.json`, add it as a workspace dependency:

```json
{
	"devDependencies": {
		"@endjinn/interface": "workspace:*"
	}
}
```

Then import the types.

## Layouts and Areas

A [`Layout`](./src/render/Layout.ts) is a `Renderer` that displays its child Renderers (the nodes reachable with
`getNode`). It groups them into named [`Area`](./src/render/Area.ts)-s:

- `Layout.areas` is a `Manager` of its Areas, keyed by Area name;
- `Layout.assignRendererToArea({ alias, area?, weight? })` places the child Renderer known as `alias` into an Area
  (moving it out of its previous one); omitting `area` keeps the current Area, which allows changing only the `weight`;
- an `Area` is an ordered `Iterable` of Renderers (ordered by `weight`, lower first; the default weight is
  `DEFAULT_RENDERER_WEIGHT` from `@endjinn/util`) with `setEntry`, `deleteEntry` and `getRenderer`;
- an `Area` is a `Source`: it emits `LifeCycleEventType.UPDATED` whenever its entries change, which Layouts use to
  refresh themselves;
- Areas are created by the `ProviderName.AREA` Provider; a Renderer disposed while in an Area leaves it automatically;
- by default, a Layout's Area blurs the elements underneath it (CSS `backdrop-filter`) on a mostly opaque primary
  background, so content behind an Area stays out of focus while the Area's own children remain sharp;
- how an Area is displayed is the Layout's concern — `AreaDisplayFormat` (`row`, `column`, `grid`) is the shared
  vocabulary, typically stored in the Layout's Module.

Children get into Areas through Commands: `CommandCreateRendererDto` carries the optional `area` / `weight`
(`LocationRendererOutput`), and `CommandAssignRendererToAreaDto` (`CommandType.ASSIGN_RENDERER_TO_AREA`) re-assigns an
existing child. Implementation guide: the `create-layout` skill (`.agents/skills/create-layout/SKILL.md`).

## Messaging

The Engine → logic direction (`Courier`, `Transmitter`, `MessageFrame`, `MessageType`) is described in
[`src/messaging/README.md`](./src/messaging/README.md). Source map of every folder: [`src/README.md`](./src/README.md).

## Domain args and `onEngine`

[`DomainArgs`](./src/injection/DomainArgs.ts) are optional, domain specific arguments a library registers on a
Provider (`setDomainSpecificArgs`); the Provider hands them to every Providable it creates in that domain.

- `addressProviderOverride` overrides the inner AddressProviders;
- `onEngine(engine)` is called by an Engine as soon as it receives the domain args. It lets a library bind resources it
  created for the domain to that Engine's lifecycle — typically `engine.addDisposeHandler(...)`. A library
  registers the same domain args on the `ProviderName.ENGINE` Provider (besides the one it targets, e.g.
  `ProviderName.MODULE`) to make the Engine receive them. Registration code runs before any Engine exists, which is why
  the Engine calls back instead of the library calling the Engine.

Example: `@endjinn/state-redux` uses it to empty its slice on Engine disposal and, when it created the Redux store
itself, to dispose that store too (a store injected through `sliceInjectorFn` is otherwise left alone).

## JSON schemas

The package publishes its DTO types as JSON schemas, generated at build time by
[`@endjinn/vite-plugin-json-schema`](../../tool/vite-plugin-json-schema) (see that plugin's README for the full
adoption guide):

- `./dto_schema.json` — all generated schema entries, aggregated
- `./dto_schema` — the importable view (`schemas`, `byName`, `definitions`)

```ts
import { schemas } from "@endjinn/interface/dto_schema";
```

## Build

- source in `src/`, ESM output + `.d.ts` in `dist/`;
- the JavaScript is packaged with Vite (library mode); the declarations are
  emitted by the repo's TypeScript 7 (`tsconfig.build.json`);
- built with the shared `@endjinn/typescript/library` preset, TypeScript 7;
- dual Node.js / browser: no Node globals (`@endjinn/eslint/library` lints
  with `globals.browser` only);
