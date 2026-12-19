# @tutorial/step001

Tutorial step 001, a [`LogicLibrary`](../../../lib/interface/src/injection/LogicLibrary.ts). It has no UI: it only
sets up the `Engine` and its Renderers.

| Export       | Purpose                                                                                                                                  |
|--------------|------------------------------------------------------------------------------------------------------------------------------------------|
| `initEngine` | Registers the libraries (DI, design, rxjs communication, redux state, essential Modules, engine, React renderer) and provides an `Engine`. When an `Engine` is passed, it is returned immediately and unchanged. |
| `initLogic`  | The `LogicLibrary` entry point; delegates to `initEngine`, then creates one `layoutSingle` Layout (`main`, `column` format) that displays `text` ("Hello World", greeting), `image` and `markdown` (`src/resource/jokes.md`, see [`resource`](./src/resource/README.md)) Renderers placed into its `main` Area. |

Library project: configs come from `@endjinn/eslint/library` and `@endjinn/typescript/library-react.json` (React renderer), bundled with Vite
(`es` format, workspace dependencies external). Not published (`private: true`).
