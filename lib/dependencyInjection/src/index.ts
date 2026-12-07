/**
 * @endjinn/dependency-injection — dependency injection framework for the Endjinn ecosystem.
 *
 * Other projects import the dependency injection framework from here:
 *
 * ```ts
 * import { /* dependencyInjection *\/ } from "@endjinn/dependency-injection";
 * ```
 *
 * Conventions:
 *
 * - dual Node.js / browser compatibility (`@endjinn/typescript/library`,
 *   `lib: ["es2022", "dom"]` — no Node globals, no browser-only assumptions
 *   where avoidable);
 * - shared `injection` types come from `@endjinn/interface`;
 * - ESM output + `.d.ts` in `dist/` — the JS is bundled with Vite, the
 *   declarations are emitted by the repo's TypeScript 7.
 */

import type { ProvidableLibrary } from "@endjinn/interface";
import { registerProvidableConstructors } from "./registerProvidableConstructors";

export * from "./communication";
export * from "./container";
export * from "./error";
export * from "./providable";
export * from "./provider";
export * from "./registerProvidableConstructors";
export * from "./state";
export * from "./structure";
export * from "./util";

const library: ProvidableLibrary = {
	registerProvidableConstructors,
};

export default library;
