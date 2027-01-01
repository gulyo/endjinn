# @tutorial/step004

Tutorial step 004, a [`LogicLibrary`](../../../lib/interface/src/injection/LogicLibrary.ts). It is
standalone (it uses nothing from other steps) and has no UI of its own: it demonstrates the **`input` Renderer** - HTML 5
input fields whose state lives in a Module.

| Export      | Purpose                                                                                                                                                                                           |
|-------------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| `initLogic` | Sets up a `layoutDual` Layout (Areas `primary` - three inputs and the button - and `secondary` - the Reducer's output). The inputs come from [`INPUT_DEMO_ENTRIES`](./src/inputDemo.constant.ts) (a `ModuleInput` + `input` Renderer each); [`createSendDataCommands`](./src/createSendDataCommands.ts) adds a `ModuleSendData` + `sendData` Renderer bound to the Modules of the inputs; then the sysRenderer / dataRenderer pairs (in `secondary`) and the `Reducer`. |

How it works: each input Renderer is bound to a `ModuleInput` (a `ModulePrimitive` extended with the optional attributes
of an HTML `input`). The `onChange` of an `<input>` issues an `UPDATE_RENDERABLE` Command that writes the new value into
`primitive`; the Module update re-renders the input. Values are JSON serializable: `string` (text, email,
date, colour, ...), `number | null` (number, range), `boolean` (checkbox). See
[`kit-module-essential`](../../../kit/kitModuleEssential) and
[`kit-renderer-essential-react`](../../../kit/kitRendererEssentialReact).

Clicking the `sendData` button transmits a `DATA` Message (`action` `"send"`) carrying the Modules bound to its Renderer -
the three inputs - through the Couriers of the Engine (the `DEBUG` Courier logs it). There is no Trigger: the Renderer
sends the Message itself.

Library project: configs come from `@endjinn/eslint/library` and `@endjinn/typescript/library-react.json`, bundled
with Vite. Not published (`private: true`).

The [`Reducer`](./src/Reducer.ts) signs up to the `CourierDirect` of the Engine (found through its alias, `COURIER_ALIAS_DIRECT`) and turns its
Messages into Markdown ([`MessageMarkdownFormatter`](./src/MessageMarkdownFormatter.ts)), written with
`UPDATE_RENDERABLE` into the Module behind a `markdown` Renderer (both created by
[`createReducerCommands`](./src/createReducerCommands.ts), both with `fadingDisabled: true`):

- `SYSTEM_INIT` - the system information (Engine id, Message id, counter, time, default weight), read from the Message
  header, shown by the sysRenderer. `initLogic` ends with `engine.ready()`, which transmits it;
- `DATA` - (sent by the button) updates both outputs: the system information from its header (sysRenderer) and the collected data
  (label, value of every input in the Message), shown by the dataRenderer.

Other Message types are ignored. The Reducer keeps no state besides its subscription.
