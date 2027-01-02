# @tutorial/step005

Tutorial step 005, a [`LogicLibrary`](../../../lib/interface/src/injection/LogicLibrary.ts). It is
standalone (it uses nothing from other steps) and has no UI of its own: it is the first step with a **back-end**.

| Export      | Purpose                                                                                                                                      |
|-------------|----------------------------------------------------------------------------------------------------------------------------------------------|
| `initLogic` | Sets up an empty `layoutSingle` Layout (`main`, its Module has the same path - the Modules of `back005` are created below it); its content (`Query` input, `Send` button, `results` Outlet) is created by the Commands `back005` returns for `SYSTEM_INIT`. Also creates the `toast` Renderer (`ModuleToast` at `main/toast`) that shows the Toasts `back005` sends, e.g. "connected" on `SYSTEM_INIT`. Ends with `engine.ready()`.                            |
| `initEngine` | Creates the Engine: besides the `DEBUG` and `DIRECT` Couriers it has an HTTP Courier (`@endjinn/courier-network`) pointing to `back005`, and the DevTools Courier (`@endjinn/devtools`, with the structure Interceptor) for the [EnDjinn DevTools extension](../../../app/devtoolExtension). |

The HTTP Courier POSTs every Message the Engine transmits (starting with `SYSTEM_INIT`) to the endpoint
[`BACK_ENDPOINT`](./src/back.constant.ts) (`/back005`), the back-end is [`back005`](../../back/back005). In dev the endpoint is
a fixed `localhost` address (demo only); `back005` allows the cross-origin request with CORS. The Commands in the
response envelope are fed to the Engine by the Courier.

Library project: configs come from `@endjinn/eslint/library` and `@endjinn/typescript/library-react.json`, bundled
with Vite. Not published (`private: true`).
