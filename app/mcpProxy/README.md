# mcpProxy — `@app/mcp-proxy`

A generic Message / Command proxy between EnDjinn Engines and MCP clients (e.g. an LLM agent).

An Engine is not a server: every exchange starts with a Message it sends through a Courier. The proxy is the Courier's
other end. It keeps what the Engines send, and offers it, plus a way back for Commands, to MCP clients. One proxy
serves any number of Engines (sessions keyed by the `engineId` of their Messages), so it fits tutorial back-ends and
live projects alike.

```
Engine ──network Courier──▶ POST /engine ─┐            ┌─ POST|GET|DELETE /mcp ◀── MCP client
       ◀── MessageEnvelope(s) ────────────┘  mcpProxy  └─ tools, resources (capability providers)
```

## Run

```sh
pnpm --filter @app/mcp-proxy dev     # sources, watch mode
pnpm --filter @app/mcp-proxy build && pnpm --filter @app/mcp-proxy start
```

`HOST` (default `127.0.0.1`), `PORT` (default `3100`) and `MCP_PROXY_CONFIG` (path of the JSON configuration, see
[Configuration](#configuration-srcconfig-srcprovider)) configure the server. Local hosts get DNS rebinding
protection (Host header validation) on `/mcp`. Register it in an MCP client as a Streamable HTTP server at
`http://127.0.0.1:3100/mcp`.

## Engine side (`src/engine`)

Point a network Courier of `@endjinn/courier-network` at `http://<host>:<port>/engine`:

- **NDJSON streaming Courier** (`createCourierStream`, `Accept: application/x-ndjson`): the response of each Message
  stays open as the Engine's envelope stream, so Commands are pushed at once (`delivery: "streamed"`). The stream of
  the latest Message is kept; the previous one is ended.
- **Plain HTTP Courier**: Commands wait and travel in the response of the Engine's next Message (`delivery: "queued"`).

For an always-current structure, add the structure Interceptor to the Courier with a `CREATE_INTERCEPTOR` Command,
`{ courier: <alias>, dto: { key: KeyInterceptor.STRUCTURE } }`, or list it in the `CREATE_COURIER` Command that creates
the Courier: `dto: { alias, key, url, interceptors: [{ key: KeyInterceptor.STRUCTURE }] }` (see `@endjinn/engine`). Without it the proxy asks for the
structure on demand (`REQUEST_STRUCTURE`).

| Class                   | Role                                                                                             |
|-------------------------|--------------------------------------------------------------------------------------------------|
| `EngineController`      | `POST /engine` handler: validates the Message, routes it, opens the stream or answers an envelope |
| `EngineSessionRegistry` | Sessions by Engine id; starts one on the first Message, ends it on `SYSTEM_SHUTDOWN`; listeners  |
| `EngineSession`         | One Engine: `messages` (queue), `structure` (slot), `outbox`; `SYSTEM_STRUCTURE` is not queued   |
| `MessageQueue`          | Bounded FIFO (oldest dropped and counted), long-polling `take`                                   |
| `StructureSlot`         | Latest structure, `next(previous, waitMs)` waits for a newer one                                 |
| `CommandOutbox`         | The way back: writes to the open `EnvelopeStream` or keeps Commands pending                      |

## MCP side (`src/mcp`)

MCP over Streamable HTTP with sessions (`McpSessionController`): each client session gets its own `ProxyServer`, built
from the **capability providers**. The proxy itself has no tools: every capability comes from a `CapabilityProvider`
(`register(context) → Disposable`), so upstream MCP servers or skills can be relayed later by adding providers
(`ProxyAppOptions.providers`) without touching the proxy. `ResourceSubscriptions` handles `resources/subscribe`, which
the SDK's `McpServer` does not.

## Configuration (`src/config`, `src/provider`)

Extra capability providers come from the JSON file named by `MCP_PROXY_CONFIG`:

```json
{ "providers": [{ "type": "<provider type>", "...": "options of that type" }] }
```

`ProxyConfigLoader` checks the shape (every entry needs a `type`); the `CapabilityProviderRegistry` maps each entry to
the `CapabilityProviderFactory` registered for its `type`, which checks its own options and creates the provider. An
unknown type stops the proxy at start (`UnknownProviderTypeError`, listing the registered types). The registry of
`src/index.ts` has no factories yet.

## Relay contracts (`src/relay`)

The configuration shapes of the planned relays, reserved under `RelayProviderType`; no factory exists for them yet:

| Type        | Config                 | Plan                                                                                   |
|-------------|------------------------|----------------------------------------------------------------------------------------|
| `mcpServer` | `McpServerRelayConfig` | Connect to an upstream MCP server (`url`, `headers`) and relay its capabilities, names prefixed with `prefix` |
| `skills`    | `SkillsRelayConfig`    | Serve the skills of `directory` (one `SKILL.md` per subfolder) as prompts and resources, names prefixed with `prefix` |

Implementing one means a factory for its type, registered in `src/index.ts`; the proxy itself does not change.

## Engine capabilities (`src/engineCapability`)

`EngineCapabilityProvider`, the built-in provider:

| Capability                              | What it does                                                                         |
|-----------------------------------------|--------------------------------------------------------------------------------------|
| `list_engines`                          | Connected Engines: id, `connected` (stream open), unread / dropped Messages, structure URI, last seen |
| `next_messages`                         | Removes and returns the oldest unread Messages; waits up to `waitMs` when none       |
| `get_structure`                         | Cached structure; none cached or `refresh`: sends `REQUEST_STRUCTURE` and waits      |
| `send_commands`                         | Sends Commands, filling in missing `pUid` / `timestamp`; returns the delivery        |
| `endjinn://engine/{engineId}/structure` | Resource of each cached structure; subscribable (`resources/updated` on a new one)   |

The provider also sends `resources/list_changed` when Engines come and go.

## Notes and limits

- Tests live in [`test/app`](../../test/app); they import through `@endjinn/source` exports (`.` → `ProxyApp`, plus
  `./config`, `./mcp`, `./provider`, `./relay`), because the package's `main` starts the server.
- The build is a Vite SSR build for Node (built-ins and npm dependencies stay external, workspace libraries are
  inlined).
- Provider names are not checked for collisions across providers; relays are expected to prefix theirs.
- State is in memory: restarting the proxy loses the queues and structures.
- There is no authentication; keep the default local binding unless the network is trusted.
- A long-lived envelope stream depends on intermediaries (proxies, load balancers) keeping idle responses open; there
  is no heartbeat yet.
