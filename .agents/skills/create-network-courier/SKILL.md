---
name: create-network-courier
description: Use when adding or changing a Courier in lib/courierNetwork (a Courier that sends Messages over the network and feeds the returned Commands to the Engine) - the Courier.commands return path, the private Source, MessageEnvelope responses, StreamParser / createCourierStreaming, DTO, key and registration, docs.
---

# create-network-courier

Network Couriers live in `lib/courierNetwork` (`@endjinn/courier-network`). A Courier POSTs the plain `MessageDto`
(Messages carry their own metadata) and receives `MessageEnvelope`-s (`{ commands, counter, pUid, timestamp }`) back; the
`commands` go to the Engine's Instructor. Existing ones: `HTTP`, `SSE`, `STREAM` (`KeyCourierNetwork`).

## Rules

- **A network Courier is a plain `Courier`.** Factory `createCourierX(baseClass): ProvidableConstructor<Courier>`
  extending `createCourierBase(baseClass)` from `@endjinn/engine`. Do **not** introduce a `CourierNetwork`-like
  interface or base factory: `Courier` is the interface the Provider knows.
- **No public way to send Commands.** No `receive` / `push` members. The `Source<CommandDto[]>` is a private field.
- **Return path** = the optional `Courier.commands` Observable. `Engine.addCourier` subscribes to it and calls
  `instruct` with every batch; nothing else is needed in the Engine.
- **Helper classes, not wrapper classes.** Parsing / unwrapping goes to small classes (`MessageEnvelopeParser`,
  `CommandUnwrapper`, `StreamParser`s). Do not wrap the `Source` in a class of its own.
- **Failure handling is a placeholder**: log with `logger` (`warn` / `error`) and drop. No retry, reconnection, ordering
  or Command validation (a validator tool will come separately).
- **No Message filtering** in the base Couriers.
- Dual Node / browser: only `fetch`, `AbortController`, `TextDecoder`. No Node globals.
- Constants (`POST`, header names, content types) go to `src/network.constant.ts`.

## The Source and `commands` (copy this shape)

Every Courier provisions its `Source` as `sysArgs` is set, exposes only the Observable, and cleans up on dispose
(`createCourierHttp`, `createCourierStreaming` are the references):

```ts
class CourierX extends createCourierBase(baseClass) implements Courier {
	readonly #abort = new AbortController();
	#commands?: Source<CommandDto[]>;
	declare public readonly dto: CourierNetworkDto;

	public override get commands(): Observable<CommandDto[]> | undefined {
		return this.#commands?.observable;
	}

	public override [Symbol.dispose](): void {
		this.#abort.abort();
		this.#commands?.[Symbol.dispose]();
		this.#commands = undefined;
		super[Symbol.dispose]();
	}

	public override get sysArgs(): SystemArgs {
		return super.sysArgs;
	}

	public override set sysArgs(value: SystemArgs) {
		super.sysArgs = value;
		const provider = resolveProvider<Source<CommandDto[]>>({
			providerName: ProviderName.SOURCE,
			containerProvider: this.sysArgs.providers,
		});
		this.#commands = provider.provide({
			dto: {},
			...this.translateAddressProvider({ provider: ProviderName.SOURCE }),
		});
	}
}
```

`transmit` is the `public override readonly transmit: Transmitter = async (message) => { ... }` field: `fetch` with
`signal: this.#abort.signal`, then `this.#commands?.next(envelope.commands)` for a non-empty envelope.

## Adding a Courier

1. **Another framing of a streamed response** (WebSocket-less, `fetch` body): implement `StreamParser`
   (`parse(chunk)` / `flush()`, buffers partial payloads) in `src/stream`, then a one-file
   `createCourierY = (baseClass) => createCourierStreaming(baseClass, { accept, createParser })`. Add the media type to
   `network.constant.ts`.
2. **Another transport** (not `fetch` + body): write a full `createCourierX` as above in its own folder. Share the
   envelope check through `MessageEnvelopeParser` (`parse(text)`).
3. **Streaming `transmit` must not wait for the stream to end**: `Engine.transmit` / `ready()` await every Courier.
   Resolve once the response starts, read the body in the background (`void this.#read(...)`), and do not log an abort
   caused by dispose.
4. Settings go to `CourierNetworkDto` (`url`, `headers`); extend it only when a Courier really needs more.
5. Add the key to `KeyCourierNetwork` and a `{ key, constructorFn: createCourierX(ProvidableBase) }` entry to the list in
   `src/registerProvidableConstructors.ts`.
6. One export per file, export from the folder's barrel and `src/index.ts`; files under 200 lines of code.

## Docs and verification

- `lib/courierNetwork/README.md`: the Courier table, wire format, error handling notes. `lib/README.md` row only changes
  when the package purpose does.
- From the repo root: `pnpm --filter @endjinn/courier-network run lint`, `run check-types`, `run build` - zero errors.
- The package has no test runner. Check behaviour against a local `node:http` server using the built `dist` of
  `dependencyInjection`, `communicationRxJs`, `stateRedux`, `engine`, `courierNetwork`, `interface`: register the
  libraries, provide an Engine, `addCourier(providers[ProviderName.COURIER].provide({ dto: { url }, key }))`, override
  `instruct` to collect batches, `await engine.ready()`. For streams, send payloads split mid-chunk and keep the
  response open to prove `ready()` returns early.
