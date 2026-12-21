/**
 * @endjinn/kit-trigger-essential — essential `Trigger` implementations for the Endjinn ecosystem.
 *
 * Other projects import the kit from here:
 *
 * ```ts
 * import { /* kit *\/ } from "@endjinn/kit-trigger-essential";
 * ```
 *
 * A kit implements frequently used Endjinn elements as concrete descendants
 * of the generic interfaces / base classes / default classes from `lib/`:
 * the `Trigger` implementations in this package extend the default `Trigger`
 * registered by `@endjinn/engine`, while shared types come from `@endjinn/interface`.
 *
 * Conventions:
 *
 * - dual Node.js / browser compatibility (`@endjinn/typescript/library`,
 *   `lib: ["es2022", "dom"]` — no Node globals, no browser-only assumptions
 *   where avoidable);
 * - ESM output + `.d.ts` in `dist/` — the JS is bundled with Vite, the
 *   declarations are emitted by the repo's TypeScript 7;
 * - npm-publishable: workspace dependencies are kept external by the Vite
 *   config;
 * - `ProvidableLibrary` contract (`@endjinn/interface`): the kit exposes
 *   `registerProvidableConstructors` so the loader can register the kit's
 *   `Trigger`-s into a set of Providers.
 */

import type { ProvidableLibrary } from "@endjinn/interface";
import { registerProvidableConstructors } from "./registerProvidableConstructors";

export * from "./enumerable";
export * from "./registerProvidableConstructors";
export * from "./trigger";

const library: ProvidableLibrary = {
	registerProvidableConstructors,
};

export default library;
