# @app/devtool-extension

Chrome DevTools extension (Manifest V3) that shows the structure and the Messages of the EnDjinn Engines of the
inspected page. The page side is [`@endjinn/devtools`](../../lib/devtools) (`CourierDevtools`); the plan is
[`doc/plan/2027-01-02_Devtools.md`](../../doc/plan/2027-01-02_Devtools.md).

Status: **phase 3** — the relay works end to end; the panel shows every page message as raw JSON. The React panel
(trees, Engine picker, Message log with payload switch) is phase 4.

## How messages travel

```
page window ──(BridgeSource.PAGE)──► content script ──port CONTENT──► background ──port PANEL──► panel
page window ◄─(BridgeSource.PANEL)── content script ◄─tabs.sendMessage── background ◄─port PANEL── panel
```

| Part              | Class (folder)                                 | Job                                                                                          |
| ----------------- | ---------------------------------------------- | -------------------------------------------------------------------------------------------- |
| content script    | `ContentRelay` ([`src/content`](./src/content)) | Forwards same-window `PAGE` messages to its port (opened lazily), posts panel requests to the page. |
| service worker    | `BackgroundRouter` ([`src/background`](./src/background)) | Content port → panels of that tab; panel requests → `chrome.tabs.sendMessage` to the bound tab.      |
| DevTools page     | [`src/entry/devtools.ts`](./src/entry/devtools.ts) | Registers the **EnDjinn** panel.                                                           |
| panel             | `PanelConnection`, `PanelLogView` ([`src/panel`](./src/panel)) | Binds its port to the inspected tab (`RelayPanelInit`), reconnects when the service worker restarts, sends `REQUEST_STRUCTURE` on open. |

- The relay classes depend on `RelayPort` ([`src/relay`](./src/relay)), the narrow part of `chrome.runtime.Port` they
  use, not on the `chrome` globals: only the files in [`src/entry`](./src/entry) touch `chrome.*`. That keeps them
  testable in [`test/app/src/devtoolExtension`](../../test/app/src/devtoolExtension) (exposed through `@endjinn/source`
  subpath exports).
- Port names and panel message kinds: [`src/enumerable`](./src/enumerable).

## Build and load

- `pnpm --filter @app/devtool-extension build` writes the unpacked extension to `dist/`: the main Vite build
  (`vite.config.ts`: the HTML pages and `background.js`, stable entry names) and a second one for the content script
  (`vite.content.config.ts`: one IIFE `content.js`, because Chrome does not load content scripts as ES modules).
  `resource/manifest.json` is copied as it is.
- Chrome → `chrome://extensions` → Developer mode → **Load unpacked** → `app/devtoolExtension/dist`.
- The inspected app has to add the Courier (see the [`@endjinn/devtools`](../../lib/devtools) README), then open
  DevTools → **EnDjinn**.

## Known limits

- Page messages sent while no panel is open are dropped; the panel asks for the structure when it opens.
- After a page reload the panel keeps the old entries and does not ask for the structure again (phase 4).
