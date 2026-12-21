# @endjinn/kit-trigger-essential

Essential `Trigger` implementations for the EnDjinn ecosystem.

A kit implements frequently used EnDjinn elements as concrete, specific implementations of the generic interfaces /
base classes / default classes from `lib/`. The Triggers of this package extend the default `Trigger`
(`createTriggerDefault` of [`@endjinn/engine`](../../lib/engine)), shared types come from
[`@endjinn/interface`](../../lib/interface).

Triggers (registered under `ProviderName.TRIGGER`, keys in `KeyTriggerEssential`):

- `dataRelay` — `TriggerDataRelay` (`createTriggerDataRelay`): whenever a watched Renderable changes, it sends a
  `MessageType.DATA` Message (`MessageDataDto`) through `Engine.transmit`. `renderables` holds every Renderable assigned
  in the `aliasMap`, by alias: the Renderable's DTO plus its current `data` as `content`. The Message counter belongs
  to the Trigger instance.

`registerProvidableConstructors` registers the Trigger classes. They extend the `Trigger` registered under the default
key, so register this kit **after** `@endjinn/engine`.

Triggers are created through the Provider (the Engine has no Trigger registry yet):

```ts
providers[ProviderName.TRIGGER].provide({
	dto: { path: ["relay"], aliasMap: { name: ["name"] } },
	key: KeyTriggerEssential.DATA_RELAY,
});
```

The watched Renderables must exist when the Trigger is created.

## Usage

In each consuming project's `package.json`, add it as a workspace dependency:

```json
{
	"dependencies": {
		"@endjinn/kit-trigger-essential": "workspace:*"
	}
}
```

## Build

- source in `src/`, ESM output + `.d.ts` in `dist/`;
- the JavaScript is packaged with Vite (library mode, workspace dependencies kept external); the declarations are
  emitted by the repo's TypeScript 7 (`tsconfig.build.json`);
- dual Node.js / browser: no Node globals;
- the package is always kept ready to be published to npm.
