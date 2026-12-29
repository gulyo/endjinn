# @tutorial/back005

Back-end of [step005](../../step/step005): an Express app (Node.js, ESM) with one endpoint, `POST /back005`
([`BACK_ENDPOINT`](./src/back.constant.ts)), that accepts the Messages of the HTTP Courier of the step.

| File                                          | Purpose                                                                                           |
|-----------------------------------------------|---------------------------------------------------------------------------------------------------|
| [`index.ts`](./src/index.ts)                  | Starts the server (port `PORT`, default `3005`).                                                  |
| [`createApp.ts`](./src/createApp.ts)          | Creates the Express app: JSON body parser + the route.                                            |
| [`MessageController.ts`](./src/MessageController.ts) | Handles a Message: `400` when the body is not a Message, otherwise logs it and answers with a `MessageEnvelope` carrying the Commands of the `Reducer`. |
| [`Reducer.ts`](./src/Reducer.ts)              | Turns a Message into Commands. `SYSTEM_INIT`: creates the `Query` text input, the `Send` button (`sendData`, bound to `Query`) and the `results` Outlet in the `main` Layout of the step; the Commands come from `createQueryCommands`, `createSendCommands`, `createResultsCommands`, and an `info` Toast saying the client connected (`createToastCommand`, shown by the `toast` Renderer of the step). `DATA` with the action `newGalleryTopic` (the `Send` button): searches images for the text of `Query` and creates a gallery of the first 7 in the `results` Outlet, labelled with the text. Other Messages: no Commands. |
| [`createGalleryCommands.ts`](./src/createGalleryCommands.ts) | Creates a gallery in the `results` Outlet: a `layoutSingle` Layout (`GRID` display, compact name `g<counter>`) with an `image` Renderer per url. |
| [`createToastCommand.ts`](./src/createToastCommand.ts) | Adds a Toast (message + variant, default `info`) to the `ModuleToast` at `main/toast`. |
| [`createOutletUpdateCommand.ts`](./src/createOutletUpdateCommand.ts) | Adds the gallery's label to the `rendererLabelMap` of the Outlet and activates it. |
| [`ImageSearch.ts`](./src/ImageSearch.ts) | The image search behind the `Reducer` (interface). Implementations: [`IconifyImageSearch`](./src/IconifyImageSearch.ts), [`SvgTileImageSearch`](./src/SvgTileImageSearch.ts) (with `SvgTile`, `SeededRandom`), combined by [`TopUpImageSearch`](./src/TopUpImageSearch.ts) (see below). |
| [`EnvelopeFactory.ts`](./src/EnvelopeFactory.ts)(./src/EnvelopeFactory.ts) | Wraps Commands into a numbered `MessageEnvelope`.                                              |

## Scripts

- `pnpm --filter @tutorial/back005 run dev` — `tsx watch`, workspace libraries resolve to their source.
- `pnpm --filter @tutorial/back005 run build` then `run start` — Vite bundle `dist/index.js`, run with `node`.

Start it next to `tutorial/entry`: step005 POSTs to `http://localhost:3005/back005` (demo only, `localhost`), the app
allows that cross-origin request with CORS (`cors` middleware).
Not published (`private: true`).

The Renderer kit is React based, so the back-end imports only **types** from it (the Renderer keys are literals checked
against `KeyRendererEssential`, see [`reducer.constant.ts`](./src/reducer.constant.ts)). Its `tsconfig` clears
`customConditions`, so these types come from the built `dist/*.d.ts` instead of the React source (which would need `jsx`).

## Galleries and the image search

The `Send` button is bound to the Modules of `Query` and `results`, so its `DATA` Message carries the query text and the
current `rendererLabelMap` of the Outlet: the back-end keeps no state, the labels of the earlier galleries come back to
it with every Message (an update replaces the whole map).

Images come from `TopUpImageSearch(IconifyImageSearch, SvgTileImageSearch)`; a gallery has 7 of them
(`GALLERY_IMAGE_COUNT`):

1. [`IconifyImageSearch`](./src/IconifyImageSearch.ts) searches icons with the free [Iconify API](https://iconify.design/docs/api/)
   (no API key) and returns the urls of their SVG files. Any failure is only logged.
2. [`SvgTileImageSearch`](./src/SvgTileImageSearch.ts) does not search: it generates decorative SVG tiles (gradient,
   translucent circles, the topic as text) as `data:image/svg+xml` urls, deterministically from the query. It needs no
   network and never fails, so it tops the gallery up to 7 when Iconify finds fewer icons (or nothing).

To change the source, implement `ImageSearch` and pass it to the `Reducer` in `MessageController`. (DuckDuckGo has no
public image API, its unofficial endpoint refuses plain clients; Openverse answers anonymous clients with `429` too
often.)

## Paths

The Module tree mirrors the Renderer tree: **a Module has the same path as the Renderer it supports** (see
[`reducer.constant.ts`](./src/reducer.constant.ts)): `["main"]` (created by the step), `["main", "Query"]`,
`["main", "Send"]`, `["main", "results"]`, `["main", "results", "g7"]` (a gallery) and
`["main", "results", "g7", "image0"]`. A node has to be created after its parent. Disposing a Module disposes the
Modules below it, and a Module being disposed makes its Renderers dispose themselves: removing `["main", "results", "g7"]`
removes the gallery, removing `["main", "results"]` the whole Outlet.
