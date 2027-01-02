# @tutorial/entry

The canonical consumer of the EnDjinn ecosystem: a React + Vite app that wires the provider system,
communication, state, design and engine libraries together (`src/logic/initEntry.ts`) and presents them in a UI.

## Structure

- `src/index.html` — the page shell: just `<div id="root">` and the module script.
- `src/index.tsx` — bootstraps the engine (`appInit`, commands) and then mounts React with `renderRoot()`.
- `src/logic/` — engine initialisation (no React). Besides the `DEBUG` and `DIRECT` Couriers the Engine gets the
  DevTools Courier (`@endjinn/devtools`, with the structure Interceptor), so the
  [EnDjinn DevTools extension](../../app/devtoolExtension) can inspect it.
- `src/presentation/` — the React tree: `App` → `MenuBar` (top bar with a button that opens a native popover) →
  `DesignSystemShowcase` (the design-system presentation and the theme selector).
- `src/style/` — style sheets built on the design-system CSS variables.

## Runtime-loaded dependencies

`vite.config.ts` publishes the workspace libraries **and** `react`, `react/jsx-runtime`, `react-dom` and
`react-dom/client` (the `peers` option of `@endjinn/vite-plugin-publish-lib`) into `dist/lib` / `dist/peer`. The app
bundle only holds the app code; the browser loads everything else through the generated import map. Every React subpath
the app imports must be listed in `peers`.

## Theming

`ThemeSelector` applies the selected theme through the `ThemeProvider` of the app Engine's Providers (`entryEngine.sysArgs.providers`) onto
`document.body`. The popover content stays mounted while the popover is closed, so the theme stays applied.
