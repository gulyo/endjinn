/**
 * @endjinn/design — Design primitives for the Endjinn ecosystem.
 *
 * Other projects import the primitives from here:
 *
 * ```ts
 * import { ... } from "@endjinn/design";
 * ```
 *
 * Conventions:
 *
 * - dual Node.js / browser compatibility (`@endjinn/typescript/library`,
 *   `lib: ["es2022", "dom"]` — no Node globals, no browser-only assumptions
 *   where avoidable);
 * - ESM output + `.d.ts` in `dist/` — the JS is bundled with Vite, the
 *   declarations are emitted by the repo's TypeScript 7.
 *
 * @packageDocumentation
 */
export { Design } from "./Design";
export { registerProvidableConstructors } from "./registerProvidableConstructors";
import type { ProvidableLibrary } from "@endjinn/interface";
import { registerProvidableConstructors } from "./registerProvidableConstructors";

export * from "./theme";

const library: ProvidableLibrary = {
	registerProvidableConstructors,
};

export default library;
