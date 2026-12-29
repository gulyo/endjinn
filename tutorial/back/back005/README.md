# @tutorial/back005

Back-end of [step005](../../step/step005): an Express app (Node.js, ESM) with one endpoint, `POST /back005`
([`BACK_ENDPOINT`](./src/back.constant.ts)), that accepts the Messages of the HTTP Courier of the step.

| File                                          | Purpose                                                                                           |
|-----------------------------------------------|---------------------------------------------------------------------------------------------------|
| [`index.ts`](./src/index.ts)                  | Starts the server (port `PORT`, default `3005`).                                                  |
| [`createApp.ts`](./src/createApp.ts)          | Creates the Express app: JSON body parser + the route.                                            |
| [`MessageController.ts`](./src/MessageController.ts) | Handles a Message: `400` when the body is not a Message, otherwise logs it and answers with a `MessageEnvelope` carrying the Commands of the `Reducer`. |
| [`Reducer.ts`](./src/Reducer.ts)              | Turns a Message into Commands. `SYSTEM_INIT`: creates the `Query` text input, the `Send` button (`sendData`, bound to `Query`) and the `results` Outlet in the `main` Layout of the step; the Commands come from `createQueryCommands`, `createSendCommands`, `createResultsCommands`. Other Messages: no Commands. |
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
