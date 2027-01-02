# @endjinn/devtools

Page side of the EnDjinn DevTools. `CourierDevtools` connects an Engine to the DevTools browser extension
([`app/devtoolExtension`](../../app), planned) over the page's own `window`; the bridge protocol types are exported so
the extension can share them. Plan: [`doc/plan/2027-01-02_Devtools.md`](../../doc/plan/2027-01-02_Devtools.md).

The Engine is not changed: the feature is opt-in, one `CREATE_COURIER` Command.

## Structure

| Folder                          | Content                                                                                      |
| ------------------------------- | -------------------------------------------------------------------------------------------- |
| [`src/courier`](./src/courier)  | `createCourierDevtools` — the Courier (key `KeyCourierDevtools.DEVTOOLS`).                   |
| [`src/bridge`](./src/bridge)    | Bridge protocol (`BridgeMessagePage`, `BridgeMessagePanel`), `DevtoolsBridge` + its `window` implementation, `PanelRequestReader`. |
| [`src/enumerable`](./src/enumerable) | `KeyCourierDevtools`, `BridgeSource` (the marker of each side's `window` messages).     |

## How it works

- **Page → extension**: `transmit` posts every Message as a `BridgeMessagePage` (`source: BridgeSource.PAGE`, the
  Engine's `pUid`, the Message) with `window.postMessage`. With `KeyInterceptor.STRUCTURE` in the Courier's chain, a
  `SYSTEM_STRUCTURE` Message precedes the next Message after each structural change.
- **Extension → page**: the content script posts `BridgeMessagePanel`s (`source: BridgeSource.PANEL`, optional Engine
  `pUid`, Commands). `PanelRequestReader` accepts only messages from the same window, addressed to this Engine (or to
  all), and keeps only the Command types in `BRIDGE_ALLOWED_COMMAND_TYPES` (`REQUEST_STRUCTURE` for now). The accepted
  Commands go to the Engine through `Courier.commands`. `REQUEST_STRUCTURE` makes every Courier send the structure,
  which is accepted by design.
- Outside a browser (no `postMessage` / `addEventListener`), the bridge is inert. Messages that cannot be cloned are
  dropped with a warning.

## Usage

```ts
import { KeyCourierDevtools, registerProvidableConstructors } from "@endjinn/devtools";
import { KeyInterceptor } from "@endjinn/engine";
import { type CommandCreateCourierDto, CommandType } from "@endjinn/interface";
import { commandHeader } from "@endjinn/util";

registerProvidableConstructors(args);

engine.instruct({
	...commandHeader(),
	type: CommandType.CREATE_COURIER,
	dto: { alias: "devtools", key: KeyCourierDevtools.DEVTOOLS, interceptors: [{ key: KeyInterceptor.STRUCTURE }] },
} satisfies CommandCreateCourierDto);
```

Tests: [`test/lib/src/devtools`](../../test/lib/src/devtools).
