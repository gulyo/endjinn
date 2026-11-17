# JSON Schema Generation & Validator Proxy — Implementation Plan

- **Date**: 2026-11-17
- **Status**: Approved plan (brainstorm concluded 2026-11-17)
- **Scope**: build-time JSON Schema generation (via `typia`) for all `*Dto` interfaces, a generic runtime schema registry with validators, and a published validator-proxy service (HTTP/JSON + SSE + LLM function calling).

---

## 1. Goals

1. Every `*Dto` interface in a library is automatically published as a **JSON Schema** (plus optional LLM function-calling specs), without hand-written schema code.
2. The schemas are usable at **runtime**: a generic **schema registry** loads them by namespaced key and validates arbitrary data — fast `typia` validators first, `ajv` (JSON Schema 2020-12) as the built-in fallback engine.
3. `validatorProxy` is a **published npm package / service** that downloads (installs + imports) schema libraries at boot and exposes validation, schema lookup, and LLM function specs over HTTP.
4. Adding a new DTO to any future library costs ~4 files and zero typia knowledge in the consuming code.

## 2. Decisions (record of the 2026-11-17 brainstorm)

| # | Decision | Choice |
|---|----------|--------|
| a | Library layout | `lib/interface` + `lib/interfaceSchema` are **siblings**; every future `runtime/<libName>` is paired with `runtime/<libName>Schema`. |
| b | Runtime libraries lane | Folder name **`runtime/`** (workspace glob `runtime/*`). Holds `Providable`/`Block`/`Module` implementations. |
| c | Proxy application | Named **`validatorProxy`** in **`app/`**, configured via `.env`, and **published as an npm package** (service + library). Requires an AGENTS.md carve-out for `app/`. |
| d | `validation/` folder | **Dropped** — never created. |
| e | Registry placement | **`lib/schemaRegistry`** (generic lane; kept separate even for the proxy, so any app can validate in-process). |
| f | Schema discovery | **Naming convention `/Dto$/`** over inheritance: half of the existing DTOs are intersection types (`ThemeDto`), one is an indexed-access alias (`EngineDto`) — only the naming is 100% consistent. Inheritance hooking is unreliable here. |
| g | Validation engines | **Both**: `typia.create<T>()` fast validators are preferred when registered; the registry falls back to a shared **Ajv** (2020-12) instance for plain schema-only registrations. |
| h | Keys | **Namespaced / domain-scoped**: `"<domain>/<DtoName>"` (e.g. `interface/ThemeDto`). |
| i | Proxy protocol v1 | HTTP/JSON **+ SSE** (batch/progress streaming) **+ LLM function calling** (typia `llm.application` mode). **WebSocket deferred.** |
| j | Build transform path | Current typia (12.x) + **`ttsc` ≥ 0.37** — natively supports the repo's TypeScript 7 toolchain. No `typescript-classic` mixing for the transform. |

## 3. Resulting structure

```text
pnpm-workspace.yaml    + "runtime/*" lane            + catalog: typia, ttsc, ajv
tool/schemagen/        @endjinn/schemagen            codegen + build plumbing for schema packages
lib/schemaRegistry/    @endjinn/schema-registry      generic runtime registry + validation engines
lib/interfaceSchema/   @endjinn/interface-schema     first schema package (sibling of lib/interface)
lib/interface/         @endjinn/interface            unchanged code; README fixed
runtime/<libName>/     (future) + runtime/<libName>Schema/   (future, same mechanism)
app/validatorProxy/    @endjinn/validator-proxy      service app, published npm package
doc/plan/              (this document)
```

Build-order graph (existing `build` task, `^build` ordering does all the work — **no new turbo tasks**):

```text
interface → interfaceSchema → (validatorProxy)
          ↘
schemagen → (every *Schema package)
schemaRegistry → validatorProxy
```

---

## 4. Work items

### Phase 0 — PoC (gate for Phases 2–4)

Objective: prove typia + `ttsc` resolve the actual DTO surface before any tooling is built.

- Scratch package (in `test/`, e.g. `test/typia-poc`): `import typia from "typia";` + `typia.json.application<ThemeDto>()`, `typia.json.application<RegistryDto<Providable>>()`, and `typia.create<ThemeDto>()`.
- Build with `ttsc --noEmit` on the repo's `catalog:typescript` (TS 7).
- **Checklist**: branded `PUid` (`string & { readonly [unique symbol]: true }`) resolves; `Record<CssVariable, string>` union-key records resolve to exact-key schemas; generic default resolution works.
- **Fallback** (only if the branded type fails): codegen rewrites DTOs referencing `PUid` to `Omit<T, "pUid"> & { pUid?: string }` inside the *generated* file only. `lib/interface` stays untouched.
- Exit criteria: all three pass, or the fallback strategy is verified in place.

### Phase 1 — Governance & tooling base

- `pnpm-workspace.yaml`: add `runtime/*` to `packages:`; add catalog entries:
  - `typia: ^12.0.1` (resolve to current stable at implementation time — the 12.x line is the TS 7-native line, "typia 12 + TS<7" is the legacy path),
  - `ttsc: ^0.37.0` (must be ≥ 0.37.0 for the TS 7.0/7.1 native plugin),
  - `ajv: ^8.17.1` (ships its own types; no `@types/ajv`).
- **AGENTS.md** (same change as the structure appears):
  - workspace tree: add `runtime/` lane; note `app/validatorProxy` as the published-service exception to "built, not published";
  - new rule: **DTO naming convention** — DTO interfaces are exported top-level and match `/Dto$/`; the convention is enforced/discovered by `@endjinn/schemagen`;
  - pointer to `tool/schemagen` as the canonical schema build recipe (rule 2–3 spirit: shared tooling lives in `tool/`).
- `lib/interface/README.md`: **retire the stale "DTO types are Zod schemas" claim** (no Zod exists in the repo); document the `/Dto$/` convention and point to `lib/interfaceSchema`.

### Phase 2 — `tool/schemagen` (`@endjinn/schemagen`)

Shared build tooling for every `*Schema` package (single source of truth, mirroring `tool/eslint`, `tool/prettier`, `tool/typescript`).

**Exports** (TS, `sideEffects`-aware):
- `generate(config)` — scan + emit:
  1. load the **published surface** of the DTO source lib (its `dist/*.d.ts`) via the classic TS compiler API (`typescript: catalog:typescript-classic`, same pattern as `tool/eslint` — d.ts parsing, no program execution);
  2. collect top-level exports matching `config.match` (default `/Dto$/`);
  3. resolve generic parameters to **defaults**; a generic without a default must appear in `config.generics`, otherwise **fail the build** with a clear diagnostic;
  4. emit `src/generated/schemas.generated.ts`, `validators.generated.ts`, `functions.generated.ts` (per `config.modes`, default `["json", "llm"]`), plus `descriptors.generated.ts`;
  5. **diagnostic**: warn when a `*Dto.ts` source file exists in the surface but no export matched (canary for broken conventions).
- `emitJson(distDir)` — import the built `descriptors.js`, write `dist/schemas/<DtoName>.json` per schema + `dist/manifest.json` (list of `{ name, file, version }`).

**Config shape** (per schema package, `schemagen.config.mjs`):

```ts
{
  surface: "@endjinn/interface",        // package whose dist surface is scanned
  domain: "interface",                  // namespaced-key prefix (your "domain" concept)
  match?: /Dto$/,                       // optional; default shown
  modes?: ["json", "llm"],              // "json" = typia.json.application, "llm" = typia.llm.application
  generators?: { RegistryDto: "RegistryDto<Providable>" }   // required entries for default-less generics
}
```

**Housekeeping**: package follows the shared trio (`@endjinn/eslint`, `@endjinn/prettier`, `@endjinn/typescript`); barrel `src/index.ts`; ≤ 200 lines/file; zero lint errors.

### Phase 3 — `lib/schemaRegistry` (`@endjinn/schema-registry`)

Generic runtime core. Knows **nothing** about Endjinn DTOs.

**API sketch** (strict, ESM, dual Node/browser where possible):

```ts
export interface DtoSchemaDescriptor {
	readonly name: string;                       // "<domain>/<DtoName>", e.g. "interface/ThemeDto"
	readonly schema: object;                     // JSON Schema object (2020-12 draft-compatible output)
	readonly validate?: (data: unknown) => ValidateResult;   // fast validator (typia), optional
	readonly llm?: object;                       // typia llm.application output (function spec), optional
}

export interface ValidateResult {
	readonly valid: boolean;
	readonly errors: ReadonlyArray<{ path: string; message: string }>;
}

export class DtoSchemaRegistry {
	register(descriptor: DtoSchemaDescriptor): this;
	registerAll(descriptors: readonly DtoSchemaDescriptor[]): this;
	has(name: string): boolean;
	get(name: string): DtoSchemaDescriptor | undefined;
	getSchema(name: string): object | undefined;
	validate(name: string, data: unknown): ValidateResult;      // descriptor.validate ?? ajv-compiled schema
	list(domain?: string): string[];                              // optional domain prefix filter
}
```

**Engine rules**:
- One shared **`Ajv`** instance (draft 2020-12, `allErrors: true`); schemas compiled **lazily** and cached per `name`.
- If `descriptor.validate` exists → use it; wrap its result into `ValidateResult`; on registration failure (a fast validator that throws unexpectedly) fall back to the Ajv path rather than 500'ing.
- Collision rule: `register` with an existing `name` **throws** (explicit over silent overwrite); `registerAll` is atomic (all-or-nothing pre-flight).

**Housekeeping**: `ajv` is a **real dependency** (catalog), everything else dev-only; barrel; ≤ 200 lines.

### Phase 4 — `lib/interfaceSchema` (`@endjinn/interface-schema`)

The first dedicated schema package; the template every future `runtime/<libName>Schema` copies.

```text
lib/interfaceSchema/
├── package.json            name @endjinn/interface-schema, private false
├── schemagen.config.mjs    { surface: "@endjinn/interface", domain: "interface", generators: { RegistryDto: "RegistryDto<Providable>" } }
├── tsconfig.json           @endjinn/typescript/library (existing pattern)
├── tsconfig.build.json     outDir dist
├── eslint.config.ts        shared + library rules
├── src/index.ts            export * from "./generated";  (barrel only)
├── src/generated/          (committed or .gitignored — decide in implementation; default: gitignored, generated on prebuild)
└── scripts/build.mjs       5-line wrapper calling @endjinn/schemagen
```

**Generated `schemas.generated.ts` (shape)**:

```ts
import type * as dto from "@endjinn/interface";
import typia from "typia";

export const ThemeDtoSchema = typia.json.application<dto.ThemeDto>();
export const ManagerDtoSchema = typia.json.application<dto.ManagerDto>();
export const RegistryDtoSchema = typia.json.application<dto.RegistryDto<dto.Providable>>();
// … one per /Dto$/ export of @endjinn/interface
```

`validators.generated.ts` mirrors with `typia.create<T>()`; `functions.generated.ts` with `typia.llm.application<T>()`; `descriptors.generated.ts` assembles:

```ts
import type { DtoSchemaDescriptor } from "@endjinn/schema-registry";
import { ThemeDtoSchema, ThemeDtoValidate, ThemeDtoLlm } from "./generated/*";

export const descriptors: readonly DtoSchemaDescriptor[] = [
	{ name: "interface/ThemeDto", schema: ThemeDtoSchema, validate: ThemeDtoValidate, llm: ThemeDtoLlm },
	// …
];
```

**manifest (scripts)**:

```json
{
	"prebuild": "node ./scripts/build.mjs generate",
	"build": "ttsc -p tsconfig.build.json",
	"postbuild": "node ./scripts/build.mjs emit-json"
}
```

`dependencies`: `@endjinn/schema-registry` (types + descriptor type); everything else (typia, ttsc, interface, tool trio) dev-only — the built JS carries no typia imports.
`exports`: `"."` → `dist/index.js` (+ types), `"./*.json"` → `dist/schemas/*.json`; `files: ["dist"]`.

### Phase 5 — `app/validatorProxy` (`@endjinn/validator-proxy`)

Published npm package + service. Node 24, plain `node:http` (no framework) → minimal runtime dependency surface.

**`.env`**:

```env
VALIDATOR_PROXY_PORT=3300
VALIDATOR_PROXY_SCHEMAS=@endjinn/interfaceSchema
VALIDATOR_PROXY_LOG_LEVEL=info
```

**Boot**: parse env → for each package in `VALIDATOR_PROXY_SCHEMAS`, `await import(pkg)` → `registry.registerAll(pkg.descriptors)` → bind HTTP.

**API (v1)** — JSON by default; `SSE` where streaming makes sense:

| Method & path | Purpose | Response |
|---|---|---|
| `POST /validate` | `{ name: "interface/ThemeDto", data: {...} }` | `200 { valid, errors: [...] }`; `404` unknown name; `400` bad body |
| `GET /schemas` | catalog | `{ "interface/ThemeDto": {...schema...}, ... }` |
| `GET /schemas/:name` | single JSON schema | schema object; `404` if absent |
| `GET /functions` | LLM function specs | `{ "<name>": typia-llm-spec, ... }` + domain-filter query `?domain=interface` |
| `POST /validate/sse` | batch streaming | `text/event-stream`; one `event: result` per item, `event: done` last |
| `GET /ready` | health | `{ status: "ok", schemas: <count> }` |

**npm surface**: `bin: { "validator-proxy": "dist/main.js" }`; `main`/`exports` expose the registry + boot function for programmatic embedding (`createProxy({ port, packages })`). `package.json` `private: false`.

**Housekeeping**: `@endjinn/eslint` node rules (not library), `.env` documented in README, `.env.example` committed, `.env` gitignored.

### Phase 6 — Docs & gates

- READMEs for all four new packages (purpose, usage, `.env` for the proxy, generated-file explanation).
- `lib/interface/README.md`: Zod claim retired, convention + generated-schemas pointer added.
- AGENTS.md rule about the schema build recipe and `/Dto$/` convention.
- Final gate: `pnpm -r lint` (zero errors, no disables), `pnpm -r check-types`, `pnpm -r build` green; `npm pack --dry-run` on `validatorProxy`.

---

## 5. Implementation order & dependencies

1. **Phase 0 PoC** — gate; do nothing else before its exit criteria are met.
2. **Phase 1** — catalog + workspace + AGENTS.md/README deltas (independent of 3–5).
3. **Phase 2 `tool/schemagen`** and **Phase 3 `lib/schemaRegistry`** — independent of each other; parallelizable.
4. **Phase 4 `lib/interfaceSchema`** — needs 2 + 3 + PoC.
5. **Phase 5 `app/validatorProxy`** — needs 3 + 4 (or stubs).
6. **Phase 6** — last.

## 6. Risks & mitigations

| Risk | Mitigation |
|---|---|
| Branded `PUid` unsupported by typia transform | PoC in Phase 0; fallback = generated-file rewrite `Omit<T,"pUid"> & { pUid?: string }`; `lib/interface` unchanged either way. |
| Generic DTOs without defaults | `schemagen.generators` is **required** per package; build fails with an actionable message if missing (first known case: `RegistryDto` → `RegistryDto<Providable>`). |
| `Record<CssVariable, string>` semantics (exact-key objects) | PoC confirms schema output; if "open records" are ever wanted, that's an interface-type change, not a tooling change. |
| `ttsc` native plugin cold build (bundled Go compile) | Expected one-time cost; CI must persist `node_modules/.cache/ttsc/{plugins,go-build}` (per ttsc cache docs) to keep pipelines green and fast. |
| `typia`/`ttsc` version drift vs TS 7 | Catalog pins (typia 12.x line, ttsc ≥ 0.37.0); upgrade both together, re-run PoC as regression gate. |
| Convention drift (new DTOs skipped) | `schemagen` warns on unmatched `*Dto.ts` files; convention documented in AGENTS.md + interface README. |
| Registry key collisions across domains | Namespaced keys by construction; `register` throws on duplicates; domain = config value, not derivable magic. |
| Fast validator throws at runtime | Registry catches and falls back to the Ajv path for that entry (fail-open to the generic engine, never a crash). |

## 7. Deferred / out of scope

- **WebSocket** endpoints — parked by decision (2026-11-17), revisit post-v1.
- Runtime schema **authoring** / hand-written schema ingestion beyond the registry's generic `register()` (the proxy only loads packages, it doesn't edit them).
- Protobuf, random data generation, and other typia modes — available later for free in the same transform pass if ever needed.
- `runtime/` lane population — first real library lands with its first owner; this plan only establishes the lanes, globs, and the copy-able template (Phase 4).

## 8. Definition of Done (v1)

- [ ] PoC passes (or branded-type fallback verified).
- [ ] `pnpm -r lint && pnpm -r check-types && pnpm -r build` all green, no `eslint-disable` without justification.
- [ ] `lib/interfaceSchema/dist/schemas/*.json` exists for every `/Dto$/` export of `@endjinn/interface`; `npm pack` surface contains only `dist/`.
- [ ] `registerAll` smoke test in Node: `registry.validate("interface/ThemeDto", good)` → valid; bad payload → structured `errors` (via fast validator AND via Ajv fallback path).
- [ ] `validatorProxy` boots from `.env`, `POST /validate`, `GET /schemas`, `GET /functions`, `POST /validate/sse` all pass manual + scripted checks; `npm pack --dry-run` clean.
- [ ] AGENTS.md, interface README, and all new package READMEs reflect the final structure.
