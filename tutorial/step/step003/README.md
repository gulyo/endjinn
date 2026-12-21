# @tutorial/step003

Tutorial step 003, a [`LogicLibrary`](../../../lib/interface/src/injection/LogicLibrary.ts). It is
standalone (it uses nothing from other steps) and has no UI of its own: it demonstrates the **`input` Renderer** - HTML 5
input fields whose state lives in a Module.

| Export      | Purpose                                                                                                                                                                                           |
|-------------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| `initLogic` | Sets up a `layoutSingle` Layout (`main`), then, for every entry of [`INPUT_DEMO_ENTRIES`](./src/inputDemo.constant.ts), creates a `ModuleInput`, an `input` Renderer for it, and a `text` Renderer bound to the same Module (the echo). |

How it works: each input Renderer is bound to a `ModuleInput` (a `ModulePrimitive` extended with the optional attributes
of an HTML `input`). The `onChange` of the `<input>` issues an `UPDATE_RENDERABLE` Command that writes the new value into
`primitive`; the Module update re-renders the input and the echo. Values are JSON serializable: `string` (text, email,
date, colour, ...), `number | null` (number, range), `boolean` (checkbox). See
[`kit-module-essential`](../../../kit/kitModuleEssential) and
[`kit-renderer-essential-react`](../../../kit/kitRendererEssentialReact).

The `dataRelay` Trigger ([`kit-trigger-essential`](../../../kit/kitTriggerEssential), created in
[`createDataRelay`](./src/createDataRelay.ts)) watches the Module of every demo input and, on each change, sends a
`DATA` Message with their current state through the Couriers of the Engine (the `DEBUG` Courier logs it).

Library project: configs come from `@endjinn/eslint/library` and `@endjinn/typescript/library-react.json`, bundled
with Vite. Not published (`private: true`).
