# messaging

Contracts of the **Engine → logic** direction. Commands travel from the logic to the Engine
(see [`../control`](../control)); Messages travel the other way, to a logic living outside the Engine.

**Status: interfaces only.** There is no Courier implementation yet and nothing in the Engine emits Messages. Who owns
the message counter, who calls `transmit` and how a Courier is registered are not decided in code.

| Element                                         | Concept                                                                                                                                                         |
| ----------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [`Courier`](./Courier.ts)                       | A `Source<MessageDto>` with a `transmit` function that sends Messages over some channel. Transmission is not guaranteed: a Courier may filter or drop Messages. |
| [`Transmitter`](./Transmitter.ts)               | The function type `(message: MessageDto) => void`.                                                                                                              |
| [`MessageDto`](./MessageDto.ts)                 | Alias of `MessageFrame`: what a Courier transmits.                                                                                                              |
| [`MessageFrame`](./message/MessageFrame.ts)     | Properties every Message carries: `type` (`MessageType`, the main filtering property), `header`, optional `action` (an `Alias`).                                |
| [`MessageHeader`](./message/MessageHeader.ts)   | `counter` (ordering / lost-message detection), `engineId`, `pUid`, `timestamp`, `defaultWeight`.                                                                |
| [`MessageDataDto`](./message/MessageDataDto.ts) | A `DATA` Message: `renderables`, the `RenderableDto`-s by alias.                                                                                                |
| [`MessageType`](../enumerable/MessageType.ts)   | `SYSTEM_INIT` (Engine set up), `SYSTEM_SHUTDOWN` (Engine being disposed), `DATA` (the state changed).                                                           |

Design notes taken from the doc comments:

- A Courier is similar to a Processor: several can be registered to one Engine, each may filter, because different
  Messages may need to reach different logics (e.g. a debugging Courier logs all Messages).
- `MessageHeader.counter` is meant to be produced by the `Counter` helper of [`@endjinn/util`](../../../util).

When an implementation lands, extend this file with the flow, and add a skill for it under `.agents/skills/`.
