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
- After a page reload the panel keeps the old entries and does not ask for the structure again (phase 4).
