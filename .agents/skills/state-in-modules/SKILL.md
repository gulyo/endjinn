---
name: state-in-modules
description: Use whenever you write or change a Block, a Module class, or a Renderer (kit/ or lib/) and it needs to remember something - data, progress, queues, flags, configuration. Decides where state lives (the Module payload, through state management) and how to keep local state minimal.
---

# state-in-modules

**Rule: the full state lives in Module payloads, behind the state management. Blocks, Module class implementations and
Renderers keep as little local state as possible - preferably none.** When you need to remember something, first try to
make it a payload property.

## Why

- The payload is the single source of truth: every Renderer, Block and Command sees the same state, it survives a
  Renderer being re-created, and it is inspectable and serializable (Redux store).
- Local fields silently diverge from the payload, are lost on dispose / remount and break when two Renderers share a
  Module.

## How

1. **Model it as payload.** Add the property to the Module's `...Payload` interface (optional, with the "absent"
   meaning documented). Queues, progress counters, "stream finished" flags, feature switches (`fadingDisabled`) all
   belong there.
2. **Change state through the Module.** Renderers and Blocks do not read-modify-write the payload from a snapshot - a
   concurrent update would be lost. Put the operation in the Module class as a method (e.g.
   `ModuleMarkdown.commitChunk()`) or as a payload shape its `update()` understands (e.g. `{ chunk }`), computed from the
   *current* state in one synchronous step. The Module class itself stores nothing: it reads `this.data` and writes
   through `super.update(...)`.
3. **Renderer components read their props.** `createRendererReactBase` owns `render` (a `RendererReactHost`) and calls the Renderer's
   `renderContent` on every Module update, so the component gets the current props - no subscription needed in it.
4. **Listen to the Module instead of overriding hooks.** To react to changes, subscribe to `module.observable`
   (`LifeCycleEventType.UPDATED`) and unsubscribe on dispose.

## Accepted local state

Only what cannot be serialized or is purely mechanical, documented in the class doc comment:

- timer / animation-frame handles, `AbortController`s, subscriptions, a `disposed` flag (see `MarkdownChunkDrainer`);
- values derived in a render (`useMemo`) - never the only copy of data.

Everything else is a smell: before adding a field to a Block, Module class or Renderer, ask "can this be a payload
property?".

## Checklist

- [ ] No data field on the class that is not rebuildable from the payload.
- [ ] Every local field has a documented, mechanical reason (handle / subscription / flag).
- [ ] State-changing operations are atomic Module operations, not snapshot read-modify-write.
- [ ] Disposal releases every handle and subscription.
