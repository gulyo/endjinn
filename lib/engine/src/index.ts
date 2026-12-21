/**
 * @endjinn/engine — core engine logic for the Endjinn ecosystem.
 *
 * Other projects import the engine from here:
 *
 * ```ts
 * import { /* engine *\/ } from "@endjinn/engine";
 * ```
 *
 * Conventions:
 *
 * - dual Node.js / browser compatibility (`@endjinn/typescript/library`,
 *   `lib: ["es2022", "dom"]` — no Node globals, no browser-only assumptions
 *   where avoidable);
 * - ESM output + `.d.ts` in `dist/` — the JS is bundled with Vite, the
 *   declarations are emitted by the repo's TypeScript 7.
 */

import type { ProvidableLibrary } from "@endjinn/interface";
import { registerProvidableConstructors } from "./registerProvidableConstructors";

export * from "./block";
export * from "./control";
export * from "./enumerable";
export * from "./error";
export * from "./messaging";
export * from "./registerProvidableConstructors";
export * from "./render";
export * from "./trigger";
export * from "./util";
export * from "./watcher";

const library: ProvidableLibrary = {
	registerProvidableConstructors,
};

export default library;
