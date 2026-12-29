# back — tutorial back-ends

Node.js apps (mostly Express) that contain and run the logic controlling the Engine of a tutorial step. A step reaches
its back-end through a network Courier (`@endjinn/courier-network`); the back-end answers with `MessageEnvelope`-s
carrying the Commands the Engine of the step should execute. Rules: [`../AGENTS.md`](../AGENTS.md).

## Members

| Project              | Package           | Purpose                                                                                      |
|----------------------|-------------------|----------------------------------------------------------------------------------------------|
| [back005](./back005)     | `@tutorial/back005` | Back-end of [step005](../step/step005): one `POST /back005` endpoint accepting its Messages.   |
