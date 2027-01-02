# @app/devtool-extension

Chrome DevTools extension (Manifest V3) that shows the structure and the Messages of the EnDjinn Engines of the
inspected page. The page side is [`@endjinn/devtools`](../../lib/devtools) (`CourierDevtools`); the plan is
[`doc/plan/2027-01-02_Devtools.md`](../../doc/plan/2027-01-02_Devtools.md).

Status: **phase 4** — relay and React panel are implemented.

## The panel

- **Toolbar**: view tabs (**Structure** / **Messages**), Engine picker (`pUid` and Message count), **Show payloads**
  switch (Messages view), **Refresh** (sends `REQUEST_STRUCTURE` to the selected Engine), **Clear**.
- **Structure**: the Renderable (Modules / Blocks), Renderer and Trigger forests of the last `SYSTEM_STRUCTURE`
  Message as trees (badge: `providerName` or `key`), and the details of the selected node (address, alias map, DTO).
- **Messages**: the last `MESSAGE_LOG_LIMIT` (500) Messages of the Engine, newest first; with the switch on, each
  shows its payload (everything but `header` and `type`).
- The theme follows DevTools (`ThemeDark` / `ThemeLight` of [`@endjinn/design`](../../lib/design) applied to the
  body), styles are CSS modules on the design-system variables. The panel forgets every Engine when the inspected
  page navigates; it asks for the structure when it opens.
- State: `PanelStore` ([`src/model`](./src/model)) holds one immutable `PanelState`; React reads it with
  `useSyncExternalStore` (`usePanelState`). Components: [`src/presentation`](./src/presentation).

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
| panel             | `PanelConnection` ([`src/panel`](./src/panel)), `PanelStore` ([`src/model`](./src/model)), `App` ([`src/presentation`](./src/presentation)) | Binds its port to the inspected tab (`RelayPanelInit`), reconnects when the service worker restarts, sends `REQUEST_STRUCTURE` on open. |

- The relay classes depend on `RelayPort` ([`src/relay`](./src/relay)), the narrow part of `chrome.runtime.Port` they
  use, not on the `chrome` globals: only the files in [`src/entry`](./src/entry) touch `chrome.*`. That keeps them
  testable in [`test/app/src/devtoolExtension`](../../test/app/src/devtoolExtension) (exposed through `@endjinn/source`
  subpath exports).
- Port names and panel message kinds: [`src/enumerable`](./src/enumerable).

## Installation

1. **Build** (from the repo root, after `pnpm install`):

   ```sh
   pnpm build:devtool
   ```

   The extension is **not** part of `pnpm build` / `turbo run build`: its package has no `build` script, only
   `build:extension`, which the root `build:devtool` script runs through Turbo (`turbo.json` task `build:extension`,
   after the `build` of the libraries it depends on). The unpacked extension is written to
   `app/devtoolExtension/dist`.
2. **Load** it in Chrome (or another Chromium browser):
   1. open `chrome://extensions`,
   2. switch on **Developer mode** (top right),
   3. click **Load unpacked** and select the `app/devtoolExtension/dist` folder.
3. **Update** after a change: run `pnpm build:devtool` again, then press the reload button of **EnDjinn DevTools**
   on `chrome://extensions` and reload the inspected page (close and reopen DevTools to reload the panel).
4. **Use**: the inspected app must add the DevTools Courier (see the [`@endjinn/devtools`](../../lib/devtools) README;
   [`tutorial/entry`](../../tutorial/entry) and [`step005`](../../tutorial/step/step005) do). Open DevTools on the page
   → **EnDjinn** tab.

### How the build works

Two Vite builds write into `dist/`: `vite.config.ts` builds the HTML pages and `background.js` (stable entry names,
`resource/manifest.json` refers to them and is copied as it is); `vite.content.config.ts` builds the content script as
one IIFE `content.js`, because Chrome does not load content scripts as ES modules.

## Known limits

- Page messages sent while no panel is open are dropped; the panel asks for the structure when it opens.
- Trees are always expanded; there is no filtering or search yet.
