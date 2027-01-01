# messaging

Contracts of the **Engine → logic** direction. Commands travel from the logic to the Engine
(see [`../control`](../control)); Messages travel the other way, to a logic living outside the Engine.

**Status:** the Engine owns a `Manager<Courier>` (`couriers`) and an async `transmit` that calls `transmit` of every
registered Courier, after running that Courier's Interceptor chain (see [`@endjinn/engine`](../../../engine)). `Engine.ready()` transmits the `SYSTEM_INIT` Message (the initialization code calls it last), `Engine.restored()` the
`SYSTEM_RESTORED` Message instead when the Engine was rebuilt from a snapshot;
the `dataRelay` Trigger sends `DATA` Messages. Who owns the message counter is not decided in code.

| Element                                         | Concept                                                                                                                                                         |
| ----------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [`Courier`](./Courier.ts)                       | A `Source<MessageDto>` with a `transmit` function that sends Messages over some channel. Transmission is not guaranteed: a Courier may filter or drop Messages. |
| `Courier.commands` (optional)                   | The return channel: an `Observable<CommandDto[]>` of Commands the logic sent back. The Engine subscribes to it in `addCourier` and instructs every batch. |
| [`CourierDto`](./CourierDto.ts)                 | The Courier's DTO: optional `alias` (its uid in `Engine.couriers`, the handle Commands address it by; set by `CREATE_COURIER`) and optional `interceptors`, its initial outbound chain in execution order. |
| [`Interceptor`](./Interceptor.ts)               | A Providable step of a Courier's outbound chain: `intercept(message)` returns the `MessageDto[]` to transmit instead (`[]` drops, more items add Messages). Provided by `ProviderName.INTERCEPTOR`; outbound only. |
| [`InterceptorDto`](./InterceptorDto.ts)         | Alias of `ProvidableDto`: the `key` / `domain` address the Interceptor constructor. |
| `Courier.interceptors` (optional)               | The chain built from `dto.interceptors` and changed by `addInterceptor` / `deleteInterceptors` (the `CREATE_INTERCEPTOR` / `DELETE_INTERCEPTOR` Commands); the Engine runs it before the Courier's `transmit`. |
| [`Transmitter`](./Transmitter.ts)               | The function type `(message: MessageDto) => Promise<void>` - always async, so transmitting never blocks.                                                         |
| [`MessageDto`](./MessageDto.ts)                 | Alias of `MessageFrame`: what a Courier transmits.                                                                                                              |
| [`MessageFrame`](./message/MessageFrame.ts)     | Properties every Message carries: `type` (`MessageType`, the main filtering property), `header`, optional `action` (an `Alias`).                                |
| [`MessageHeader`](./message/MessageHeader.ts)   | `counter` (ordering / lost-message detection), `engineId`, `pUid`, `timestamp`, `defaultWeight`.                                                                |
| [`MessageDataDto`](./message/MessageDataDto.ts) | A `DATA` Message: `renderables`, the `RenderableDto`-s by alias.                                                                                                |
| [`MessageSystemStructureDto`](./message/MessageSystemStructureDto.ts) | A `SYSTEM_STRUCTURE` Message: `structure`, the `EngineSnapshotDto` of `Engine.structure()` (no payloads). Sent on a `REQUEST_STRUCTURE` Command or by a Courier's structure Interceptor; never attached to other Messages. |
| [`MessageSystemWarningDto`](./message/systemWarning/MessageSystemWarningDto.ts) | A `SYSTEM_WARNING` Message, composed of subtypes on the `askRenderer` pattern: `MessageSystemWarningBase<TPayload>` (`warning`: `MessageSystemWarningType`, `payload`, plus `commandPUid` / `commandType` of the originating Command) and one interface per reason, `MessageSystemWarningInvalidPathDto` (payload: the invalid `PathTree`), `MessageSystemWarningInvalidAliasDto` (payload: the unknown or taken `Alias`), `MessageSystemWarningInvalidAddressDto` (payload: the unmatched `AddressProvider`). |
| [`MessageType`](../enumerable/MessageType.ts)   | `SYSTEM_INIT` (Engine set up), `SYSTEM_RESTORED` (Engine rebuilt from a snapshot, instead of `SYSTEM_INIT`), `SYSTEM_SHUTDOWN` (Engine being disposed), `DATA` (the state changed), `SYSTEM_WARNING` (the Engine could not do what a Command asked), `SYSTEM_STRUCTURE` (the Engine structure).                                                           |

Design notes taken from the doc comments:

- A Courier is similar to a Processor: several can be registered to one Engine, each may filter, because different
  Messages may need to reach different logics (e.g. a debugging Courier logs all Messages).
- `MessageHeader.counter` is meant to be produced by the `Counter` helper of [`@endjinn/util`](../../../util).

When an implementation lands, extend this file with the flow, and add a skill for it under `.agents/skills/`.
