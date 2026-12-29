/**
 * @endjinn/courier-network — Couriers that send Messages over the network and feed the returned Commands to the
 * Engine.
 *
 * ```ts
 * import { KeyCourierNetwork, registerProvidableConstructors } from "@endjinn/courier-network";
 * ```
 *
 * Conventions:
 *
 * - dual Node.js / browser compatibility: only `fetch` and `AbortController`, no Node globals;
 * - ESM output + `.d.ts` in `dist/` — the JS is bundled with Vite, the declarations are emitted by the repo's
 *   TypeScript 7.
 */

import type { ProvidableLibrary } from "@endjinn/interface";
import { registerProvidableConstructors } from "./registerProvidableConstructors";

export * from "./dto";
export * from "./enumerable";
export * from "./envelope";
export * from "./http";
export * from "./registerProvidableConstructors";
export * from "./stream";

const library: ProvidableLibrary = {
	registerProvidableConstructors,
};

export default library;
