---
name: create-system-warning
description: Use when a Processor (or other Engine code) must tell the logic that a Command could not be carried out - adding a new MessageSystemWarningType reason, its MessageSystemWarning...Dto subtype and payload, and transmitting the SYSTEM_WARNING Message with the originating Command's pUid and type.
---

# create-system-warning

A `SYSTEM_WARNING` Message (`MessageType.SYSTEM_WARNING`) is how the Engine reports "I could not do what this Command
asked" to the logic, through `engine.transmit`. It is composed like the `askRenderer` Commands: a base interface, one
interface per reason, a union. Reference implementation: `ProcessorDeleteRenderable` (`lib/engine/src/control`).

## Adding a new reason (`lib/interface`)

1. `src/enumerable/MessageSystemWarningType.ts` - add a member (`camelCase` string value) with a doc comment that names
   the payload.
2. `src/messaging/message/systemWarning/MessageSystemWarning<Reason>Dto.ts` - `extends MessageSystemWarningBase<TPayload>`
   and narrows `warning` to the new enum member. The payload is JSON serializable and reason specific.
3. Add the new interface to the union in `MessageSystemWarningDto.ts` and export it from the folder `index.ts`
   (alphabetical).
4. Update the table row in `src/messaging/README.md` if the composition changes.

`MessageSystemWarningBase` already carries `commandPUid` and `commandType` (the originating Command), `warning`,
`payload`, and the `MessageFrame` properties (`type`, `header`). Never redefine them.

## Sending it (`lib/engine`, in a Processor)

```ts
void engine?.transmit({
	type: MessageType.SYSTEM_WARNING,
	warning: MessageSystemWarningType.INVALID_PATH,
	payload: command.path,
	commandPUid: command.pUid,
	commandType: command.type,
	header: {
		counter: 0,
		defaultWeight: DEFAULT_RENDERER_WEIGHT,
		engineId: engine.pUid,
		pUid: generatePUid(),
		timestamp: Date.now(),
	},
});
```

- `transmit` is async and never throws for a failing Courier: fire it with `void`, do not `await` in `process`.
- The Processor must not do the work and then warn: on the warning path it changes nothing and returns `false`.
- `header.counter` is `0` until the owner of the message counter is decided (same as `Engine.ready`).

## Then

Build `lib/interface` (`pnpm build`) before type-checking `lib/engine`, run `pnpm exec eslint --fix .` in both, and
update the README of the Processor's package (`lib/engine/README.md` Processors list).
