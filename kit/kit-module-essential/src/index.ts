/**
 * @endjinn/kit-module-essential — essential `Module` implementations for the Endjinn ecosystem.
 *
 * Other projects import the kit from here:
 *
 * ```ts
 * import { /* kit *\/ } from "@endjinn/kit-module-essential";
 * ```
 *
 * A kit implements frequently used Endjinn elements as concrete descendants
 * of the generic interfaces / base classes / default classes from `lib/`:
 * the `Module` implementations in this package will extend the generic
 * `Module` base classes shipped by `@endjinn/dependency-injection`
 * (e.g. `ModuleBase`, `ModuleDefault`), while shared types come from
 * `@endjinn/interface`.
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
 *   `Module`-es into a set of Providers.
 *
 * NOTE: no `Module` implementations are provided yet.
 */

import type { ProvidableLibrary } from "@endjinn/interface";
import { registerProvidableConstructors } from "./registerProvidableConstructors";

export { registerProvidableConstructors } from "./registerProvidableConstructors";

const library: ProvidableLibrary = {
	registerProvidableConstructors,
};

export default library;
