# step — tutorial steps

Holds the tutorial steps. Each step is a [`LogicLibrary`](../../lib/interface/src/injection/LogicLibrary.ts): a
library that carries one piece of application logic and exposes it through `initLogic(engine?)`.

## Concept

- `initLogic` takes an `Engine` - or creates one when none is passed -, applies the logic of the step on it, and
  returns the `Engine`.
- **Steps are standalone.** Every step is an independent project: it knows nothing of the other steps, never uses
  logic from them (no dependency on another step, no shared code) and is never chained with them. Each step sets up
  everything it needs itself, even where that duplicates another step.
- It is the logic-side counterpart of a `ProvidableLibrary`: a `ProvidableLibrary` registers Providable
  constructors (*what can be built*), a `LogicLibrary` uses the built Engine (*what the app does*).

## Members

| Project                | Package             | Purpose                                                  |
|------------------------|---------------------|----------------------------------------------------------|
| [step001](./step001)   | `@tutorial/step001` | Sets up the `Engine` (`initEngine`); exposes `initLogic`. |
| [step002](./step002)   | `@tutorial/step002` | Standalone; a `main` Layout with a `markdown` Renderer that is streamed chunk by chunk (typing + fade-in). |
| [step003](./step003)   | `@tutorial/step003` | Standalone; a `main` Layout with `input` Renderers (HTML 5 input types) bound to Modules, each echoed by a `text` Renderer. |
| [step004](./step004)   | `@tutorial/step004` | Standalone; three `input` Renderers and a `sendData` button that transmits their data as a `DATA` Message, shown by `markdown` Renderers. |

| [step005](./step005)   | `@tutorial/step005` | Standalone; a `layoutSingle` Layout and an HTTP Courier (`@endjinn/courier-network`) posting every Message to the back-end `back005`. |

## Creating a new step

Steps are **library projects**, not apps (no HTML, no UI of their own). The procedure (framework question, scaffolding,
registration in `tutorial/entry`, docs) lives in the `create-tutorial-step` skill
(`.agents/skills/create-tutorial-step/SKILL.md`); add each new step to the member tables of this README and of
[`../README.md`](../README.md).
