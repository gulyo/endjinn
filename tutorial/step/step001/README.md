# @tutorial/step001

Tutorial step 001, a [`LogicLibrary`](../../../lib/interface/src/injection/LogicLibrary.ts). It has no UI: it only
sets up the `Engine`.

| Export       | Purpose                                                                                                                                  |
|--------------|------------------------------------------------------------------------------------------------------------------------------------------|
| `initEngine` | Registers the libraries (DI, design, rxjs communication, redux state, engine, React renderer) and provides an `Engine`. When an `Engine` is passed, it is returned immediately and unchanged. |
| `initLogic`  | The `LogicLibrary` entry point; delegates to `initEngine`. |

Library project: configs come from `@endjinn/eslint/library` and `@endjinn/typescript/library-react.json` (React renderer), bundled with Vite
(`es` format, workspace dependencies external). Not published (`private: true`).
