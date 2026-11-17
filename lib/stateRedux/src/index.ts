/**
 * @endjinn/state-redux — Redux-backed state management primitives for the Endjinn ecosystem.
 *
 * Other projects import the primitives from here:
 *
 * ```ts
 * import { StateStore } from "@endjinn/state-redux";
 * ```
 *
 * Conventions:
 *
 * - dual Node.js / browser compatibility (`@endjinn/typescript/library`,
 *   `lib: ["es2022", "dom"]` — no Node globals, no browser-only assumptions
 *   where avoidable);
 * - shared `injection` contracts come from
 *   [`@endjinn/interface`](../interface);
 * - the Redux runtime is a **peer dependency** — the consumer provides
 *   `redux` / `@reduxjs/toolkit`, they are kept external in the Vite
 *   library bundle;
 * - ESM output + `.d.ts` in `dist/` — the JS is bundled with Vite, the
 *   declarations are emitted by the repo's TypeScript 7.
 */

export * from "./interface";

import type { ProvidableLibrary } from "@endjinn/interface";
import { registerProvidableConstructors } from "./registerProvidableConstructors";

export { registerProvidableConstructors } from "./registerProvidableConstructors";
export * from "./stateManagement";
export * from "./util";

const library: ProvidableLibrary = {
	registerProvidableConstructors,
};

export default library;
