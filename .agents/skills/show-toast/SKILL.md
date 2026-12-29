---
name: show-toast
description: Use when an Engine should show temporary messages (Toasts) to the user - adding the ModuleToast + toast Renderer to a Layout (e.g. in a tutorial step) and sending info / success / warning / error Toasts from the logic or a back-end with UPDATE_RENDERABLE Commands. Not for SYSTEM_WARNING Messages (those go to the back-end, see create-system-warning).
---

# show-toast

A Toast is a temporary message **for the user**: the `toast` Renderer (`kit/kitRendererEssentialReact`) shows the
`visible` Toasts of a `ModuleToast` (`kit/kitModuleEssential`). Toasts are shown by updating the Module - there is no
special Command. (`SYSTEM_WARNING` Messages are the opposite direction: Engine -> back-end, `create-system-warning`.)
Reference: `tutorial/step/step005/src/initLogic.ts` (setup) and `tutorial/back/back005/src/createToastCommand.ts` (send).

## 1. Add the Toast to the Engine (client side, once)

Prerequisites: the Engine registered `@endjinn/kit-module-essential` and `@endjinn/kit-renderer-essential-react`.
Create the Module first, then the Renderer, **as a child of a Layout** (only the Renderers reachable from the rendered
root are displayed). Keep the mirrored tree (`structure-modules-and-renderers` skill): same path for both.

```ts
{
	...commandHeader(),
	type: CommandType.CREATE_MODULE,
	dto: { path: ["main", "toast"], key: KeyModuleEssential.TOAST, content: {}, providerName: ProviderName.MODULE },
} satisfies CommandCreateModuleDto<ModuleToastPayload>,
{
	...commandHeader(),
	type: CommandType.CREATE_RENDERER,
	dto: { path: ["main", "toast"], key: KeyRendererEssential.TOAST, aliasMap: { toast: ["main", "toast"] } },
	area: "main",
} satisfies CommandCreateRendererDto<RendererToastAlias, RendererLayoutSingleArea>,
```

- `content` may set `maxVisible` (default 2), `defaultTimeout` (ms, default 5000) and `corner` (`bottomRight` default,
  `bottomLeft`, `topLeft`, `topRight`).
- The key must be the `KeyModuleEssential.TOAST` Module (a class with `admit`); the default Module would only store.
- One Toast Renderer per container is enough; several can live in different containers.

## 2. Send a Toast (from the logic, or a back-end Reducer)

An `UPDATE_RENDERABLE` Command on the Module's path with the write-only `toast` property:

```ts
{
	...commandHeader(),
	type: CommandType.UPDATE_RENDERABLE,
	path: ["main", "toast"],
	payload: { toast: { message: "Connected.", variant: "info" } },
} satisfies CommandUpdateRenderableDto<ModuleToastUpdate>
```

- `variant`: `info` (default) / `success` / `warning` / `error` - Theme colors, errors are announced as alerts.
- `dismissible` (default `true`): the user can close it. `timeout` (ms) overrides `defaultTimeout`; `noTimeout: true`
  keeps the Toast until it is dismissed (`timeout: 0` is taken literally - it vanishes at once).
- Send it in the same batch as other Commands, e.g. a back-end returns it for `SYSTEM_INIT` (`createToastCommand`).
  A back-end imports only **types** from the kits; the Renderer key is a literal checked with `satisfies`
  (`reducer.constant.ts` of `back005`).
- Toasts above `maxVisible` wait in the queue and appear as room frees up; nothing to do for that.
- Remove one early: `payload: { dismiss: id }` (the `id` is in `visible`; the dismiss button sends the same).

## 3. Notes

- Placement is CSS anchoring to the element containing the Renderer (inside a Layout: the Layout's element), no
  container needs `position: relative`. Details: `kit/kitRendererEssentialReact/README.md`.
- State lives in the Module payload; the Renderer keeps only timers (`state-in-modules`).
- Verify by running the app (`pnpm dev` at the root): the Toast shows in its corner and disappears after the timeout.
  Lint / type-check the touched packages.
