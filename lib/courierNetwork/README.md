# @endjinn/courier-network

Couriers that send Messages over the network and feed the `CommandDto`-s the other end returns to the Engine's
Instructor. Dual Node.js / browser: only `fetch` and `AbortController` are used.

| Courier                                | Key (`KeyCourierNetwork`) | Response                                                                 |
| -------------------------------------- | ------------------------- | ------------------------------------------------------------------------ |
| [`createCourierHttp`](./src/http)      | `HTTP`                    | One JSON `MessageEnvelope` in the response body.                         |
| [`createCourierSse`](./src/stream)     | `SSE`                     | A Server-Sent Events stream, the `data` of every event is an envelope.   |
| [`createCourierStream`](./src/stream)  | `STREAM`                  | Newline-delimited JSON (NDJSON), every line is an envelope.              |

All of them POST the Message and take the same settings ([`CourierNetworkDto`](./src/dto): `url`, `headers`, plus the optional `interceptors` chain inherited from `CourierDto`).
The SSE and NDJSON Couriers are one implementation, `createCourierStreaming`, parameterized with a `StreamParser`
(`SseParser`, the SSE protocol interpreter, or `NdjsonParser`). A Vercel AI SDK based Courier is a separate, later topic.

## How the return path works

`Courier` has an optional `commands` Observable (`Observable<CommandDto[]>`). `Engine.addCourier` subscribes to it when
present and calls `instruct` with every emitted batch; the subscriptions end when the Engine is disposed.

A network Courier is a plain `Courier` implementation (`createCourierBase`) with no public way of sending Commands. It
creates a `Source` from the Source Provider as `sysArgs` is set and keeps it private: `commands` exposes only its
Observable. Unwrapping responses is the job of the `CommandUnwrapper` helper class in [`src/http`](./src/http).

## Wire format

Request (all Couriers): `POST <dto.url>`, `Content-Type: application/json` (+ `dto.headers`), the body is the plain
`MessageDto`: it carries its own metadata. The streaming Couriers also send `Accept: text/event-stream` or
`application/x-ndjson`.

Response: a [`MessageEnvelope`](./src/envelope) `{ commands, counter, pUid, timestamp }`: the `CommandDto`-s plus the
information on the result. `HTTP`: the whole body of a `2xx` response (`204` or an empty `commands` array means no
Commands). `SSE` / `STREAM`: every event / line of the stream, as many as the server sends until it ends the response.

The streaming `transmit` resolves as soon as the response starts, the stream is read in the background, so
`Engine.transmit` and `Engine.ready()` never wait for a stream to end.

## Error handling

Placeholder by design: network errors, non-2xx statuses and malformed bodies, events or lines are only logged (`logger.warn` /
`logger.error`) and the Message is dropped. There is no retry, reconnection (nor `Last-Event-ID` resume), ordering of responses or validation of the Commands yet.

## Usage

```ts
import { type CourierNetworkDto, KeyCourierNetwork, registerProvidableConstructors } from "@endjinn/courier-network";
import { type CommandCreateCourierDto, CommandType } from "@endjinn/interface";
import { commandHeader } from "@endjinn/util";

registerProvidableConstructors(args);
const createCourier: CommandCreateCourierDto<CourierNetworkDto> = {
	...commandHeader(),
	type: CommandType.CREATE_COURIER,
	dto: { alias: "back", key: KeyCourierNetwork.HTTP, url: "https://example.com/engine" },
};
engine.instruct(createCourier);
```

Workspace dependency: `"@endjinn/courier-network": "workspace:*"`.
