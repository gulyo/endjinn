/**
 * @endjinn/communication-rxjs — RxJS-backed communication primitives for the Endjinn ecosystem.
 *
 * Other projects import the primitives from here:
 *
 * ```ts
 * import { RxSource } from "@endjinn/communication-rxjs";
 * ```
 *
 * Conventions:
 *
 * - dual Node.js / browser compatibility (`@endjinn/typescript/library`,
 *   `lib: ["es2022", "dom"]` — no Node globals, no browser-only assumptions
 *   where avoidable);
 * - shared `communication` + `injection` contracts come from
 *   [`@endjinn/interface`](../interface);
 * - the RxJS runtime is a **peer dependency** — the consumer provides `rxjs`,
 *   it is kept external in the Vite library bundle;
 * - ESM output + `.d.ts` in `dist/` — the JS is bundled with Vite, the
 *   declarations are emitted by the repo's TypeScript 7.
 */

import type { ProvidableLibrary } from "@endjinn/interface";
import { registerProvidableConstructors } from "./registerProvidableConstructors";

export { registerProvidableConstructors } from "./registerProvidableConstructors";
export { SourceRxJs } from "./SourceRxJs";

const library: ProvidableLibrary = {
	registerProvidableConstructors,
};

export default library;
