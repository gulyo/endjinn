# endjinn

A complex ecosystem for building dynamic web pages.

EnDjinn is a **framework**: reusable generic libraries, concrete "kit" implementations of the framework's core
elements, shared build tooling, and tutorial apps that show it all in action — all in one pnpm + Turborepo monorepo.

## Structure

| Section                   | What it is                                                                                                                                     |
|---------------------------|------------------------------------------------------------------------------------------------------------------------------------------------|
| [`lib/`](./lib)           | Reusable TypeScript libraries — the framework's generic contracts, base classes, and shared types (dual Node.js / browser, npm-publish-ready). |
| [`kit/`](./kit)           | Concrete, ready-to-use implementations of frequently used EnDjinn elements (e.g. `Block`, `Module`).                                           |
| [`tool/`](./tool)         | Shared tooling as the single source of truth: ESLint, Prettier, and TypeScript presets, plus a JSON-schema Vite plugin.                        |
| [`tutorial/`](./tutorial) | Tutorial apps demonstrating the ecosystem (built, not published to npm).                                                                       |
| [`app/`](./app)           | Stand-alone applications built on the libraries (e.g. the MCP proxy between Engines and MCP clients).                                          |
| [`test/`](./test)         | Test projects (Vitest) verifying the libraries and applications; never published.                                                             |

**Reading order for agents and developers**: this file → [`AGENTS.md`](./AGENTS.md) (global rules) → the section
`README.md` you are working in → the package `README.md`.
